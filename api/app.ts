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
import { uploadToStorage, isStorageConfigured } from "./lib/upload";

const app = new Hono<{ Bindings: HttpBindings }>();

app.use(bodyLimit({ maxSize: 50 * 1024 * 1024 }));

app.use("*", cors({
  origin: env.isProduction ? (origin) => origin : "*",
  credentials: true,
  allowMethods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowHeaders: ["Content-Type", "Authorization"],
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

setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of rateLimitStore) {
    if (entry.resetAt <= now) rateLimitStore.delete(key);
  }
}, 60_000);

function rateLimit(opts: { windowMs: number; max: number }) {
  return async (c: any, next: any) => {
    const ip = c.req.header("x-forwarded-for") || c.req.header("x-real-ip") || "unknown";
    const now = Date.now();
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
  try {
    const formData = await c.req.formData();
    const file = formData.get("file") as File | null;
    if (!file) {
      return c.json({ error: "No file provided" }, 400);
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/svg+xml", "application/pdf", "video/mp4"];
    if (!allowedTypes.includes(file.type)) {
      return c.json({ error: "File type not allowed" }, 400);
    }

    const maxSize = 10 * 1024 * 1024;
    if (file.size > maxSize) {
      return c.json({ error: "File too large (max 10MB)" }, 400);
    }

    const ext = file.name.split(".").pop() || "bin";
    const filename = `${nanoid()}.${ext}`;
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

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

app.use("/api/trpc/*", async (c) => {
  return fetchRequestHandler({
    endpoint: "/api/trpc",
    req: c.req.raw,
    router: appRouter,
    createContext,
  });
});
app.all("/api/*", (c) => c.json({ error: "Not Found" }, 404));

export default app;
