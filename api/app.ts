import { Hono } from "hono";
import { bodyLimit } from "hono/body-limit";
import { cors } from "hono/cors";
import type { HttpBindings } from "@hono/node-server";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { appRouter } from "./router";
import { createContext } from "./context";
import { env } from "./lib/env";
import { logger } from "./lib/logger";
import { getMockUser } from "./mock-auth";
import { nanoid } from "nanoid";
import { extensionForMimeType, hasValidFileSignature, isStorageConfigured, uploadToStorage } from "./lib/upload";
import { authenticateRequest } from "./kimi/auth";
import { Redis } from "@upstash/redis";
import { sql } from "drizzle-orm";
import { getDb } from "./queries/connection";

const app = new Hono<{ Bindings: HttpBindings }>();

app.use("*", async (c, next) => {
  const requestId = c.req.header("x-request-id") || nanoid();
  const startedAt = Date.now();
  c.header("x-request-id", requestId);
  await next();
  logger.info("request", `${c.req.method} ${c.req.path} ${c.res.status} ${Date.now() - startedAt}ms`, { requestId });
});

app.use(bodyLimit({ maxSize: 50 * 1024 * 1024 }));

function getAllowedOrigins(): Set<string> {
  const origins = new Set<string>();
  if (env.appOrigin) {
    origins.add(env.appOrigin);
    try {
      const parsed = new URL(env.appOrigin);
      const altHost = parsed.hostname.startsWith("www.")
        ? parsed.hostname.slice(4)
        : `www.${parsed.hostname}`;
      origins.add(`${parsed.protocol}//${altHost}${parsed.port ? `:${parsed.port}` : ""}`);
    } catch {
      // Ignore invalid origin format
    }
  }
  return origins;
}

const allowedOrigins = getAllowedOrigins();

app.use("*", cors({
  origin: env.isProduction
    ? (origin) => (origin && allowedOrigins.has(origin) ? origin : "")
    : "*",
  credentials: true,
  allowMethods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowHeaders: ["Content-Type", "Authorization", "x-requested-with"],
}));

app.use("/api/trpc/*", async (c, next) => {
  const method = c.req.method;
  if (method !== "GET" && method !== "HEAD" && method !== "OPTIONS") {
    const header = c.req.header("x-requested-with");
    if (header !== "fetch") {
      return c.json({ error: "Missing CSRF header" }, 403);
    }
  }
  await next();
});

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();
const redis = env.upstashRedisUrl && env.upstashRedisToken
  ? new Redis({ url: env.upstashRedisUrl, token: env.upstashRedisToken })
  : null;

const cleanupTimer = setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of rateLimitStore) {
    if (entry.resetAt <= now) rateLimitStore.delete(key);
  }
}, 60_000);
if (cleanupTimer && typeof cleanupTimer === "object" && "unref" in cleanupTimer) {
  (cleanupTimer as any).unref();
}

function rateLimit(opts: { windowMs: number; max: number }) {
  return async (c: any, next: any) => {
    const ip = c.req.header("x-forwarded-for") || c.req.header("x-real-ip") || "unknown";
    const key = `rate-limit:${c.req.path}:${ip}`;
    const now = Date.now();

    if (redis) {
      try {
        const count = await redis.incr(key);
        if (count === 1) await redis.expire(key, Math.ceil(opts.windowMs / 1000));
        if (count > opts.max) return c.json({ error: "Too many requests" }, 429);
        await next();
        return;
      } catch (error) {
        logger.warn("rate-limit", "Shared limiter unavailable; using local fallback", error);
      }
    }

    const entry = rateLimitStore.get(ip);
    if (entry && entry.resetAt > now) {
      if (entry.count >= opts.max) {
        return c.json({ error: "Too many requests" }, 429);
      }
      entry.count++;
    } else {
      rateLimitStore.set(ip, { count: 1, resetAt: now + opts.windowMs });
    }
    await next();
  };
}

app.use("/api/trpc/enquiry.create", rateLimit({ windowMs: 60_000, max: 10 }));
app.use("/api/trpc/property.search", rateLimit({ windowMs: 60_000, max: 30 }));
app.use("/api/trpc/blog.create", rateLimit({ windowMs: 60_000, max: 5 }));
app.use("/api/trpc/property.create", rateLimit({ windowMs: 60_000, max: 5 }));
app.use("/api/upload", rateLimit({ windowMs: 60_000, max: 20 }));
app.use("/api/trpc/*", rateLimit({ windowMs: 60_000, max: 100 }));

if (env.isProduction === false) {
  app.get("/api/mock/login/:userId", (c) => {
    const userId = c.req.param("userId");
    const user = getMockUser(userId);
    if (!user) {
      return c.json({ error: "Mock user not found" }, 404);
    }
    c.header(
      "Set-Cookie",
      `mock_user=${userId}; Path=/; HttpOnly; SameSite=Lax`,
    );
    return c.redirect("/admin", 302);
  });
}

app.post("/api/upload", async (c) => {
  let user;
  try {
    user = await authenticateRequest(c.req.raw.headers);
  } catch {
    return c.json({ error: "Unauthorized" }, 401);
  }
  if (user.role !== "admin") {
    return c.json({ error: "Forbidden" }, 403);
  }

  try {
    const formData = await c.req.formData();
    const file = formData.get("file") as File | null;
    if (!file) {
      return c.json({ error: "No file provided" }, 400);
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif", "application/pdf", "video/mp4"];
    if (!allowedTypes.includes(file.type)) {
      return c.json({ error: "File type not allowed" }, 400);
    }

    const maxSize = 4.5 * 1024 * 1024;
    if (file.size > maxSize) {
      return c.json({ error: "File too large (max 4.5MB)" }, 400);
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    if (!hasValidFileSignature(file.type, buffer)) {
      return c.json({ error: "File contents do not match the declared type" }, 400);
    }

    const filename = `${nanoid()}.${extensionForMimeType(file.type)}`;

    let url: string;
    if (isStorageConfigured()) {
      url = await uploadToStorage(`uploads/${filename}`, buffer, file.type);
    } else {
      return c.json({ error: "Storage not configured" }, 500);
    }

    return c.json({
      url,
      filename,
      originalName: file.name,
      mimeType: file.type,
      size: file.size,
    });
  } catch (error) {
    logger.error("upload", "Upload failed", error);
    return c.json({ error: "Upload failed" }, 500);
  }
});

app.get("/api/health", async (c) => {
  const sharedRateLimitReady = Boolean(redis);
  let databaseReady = true;
  if (env.isProduction) {
    try {
      await getDb().execute(sql`select 1`);
    } catch (error) {
      databaseReady = false;
      logger.error("health", "Database health check failed", error);
    }
  }
  const healthy = !env.isProduction || databaseReady;
  return c.json({
    ok: healthy,
    service: "api",
    rateLimitBackend: sharedRateLimitReady ? "upstash" : "memory",
    database: databaseReady ? "ready" : "unavailable",
  }, healthy ? 200 : 503);
});

app.use("/api/trpc/*", async (c) => {
  const response = await fetchRequestHandler({
    endpoint: "/api/trpc",
    req: c.req.raw,
    router: appRouter,
    createContext,
  });

  // Cache public read-only tRPC GET queries at CDN edge to prevent cold-start stalls
  const isPublicGet =
    c.req.method === "GET" &&
    !c.req.header("authorization") &&
    !c.req.path.includes("auth.") &&
    !c.req.path.includes("user.") &&
    !c.req.path.includes("enquiry.") &&
    !c.req.path.includes("activityLog.") &&
    !c.req.path.includes("media.");

  if (isPublicGet && response.status === 200 && !response.headers.has("Cache-Control")) {
    const headers = new Headers(response.headers);
    headers.set("Cache-Control", "public, max-age=30, s-maxage=120, stale-while-revalidate=300");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }

  return response;
});
app.all("/api/*", (c) => c.json({ error: "Not Found" }, 404));

export default app;
