import type { FetchCreateContextFnOptions } from "@trpc/server/adapters/fetch";
import type { User } from "@db/schema";
import { authenticateRequestOrCreate } from "./kimi/auth";
import { logger } from "./lib/logger";

export type TrpcContext = {
  req: Request;
  resHeaders: Headers;
  user?: User;
};

export async function createContext(
  opts: FetchCreateContextFnOptions,
): Promise<TrpcContext> {
  const ctx: TrpcContext = { req: opts.req, resHeaders: opts.resHeaders };

  if (process.env.NODE_ENV !== "production") {
    const cookies = opts.req.headers.get("cookie") || "";
    const mockUserMatch = cookies.match(/mock_user=([^;]+)/);
    if (mockUserMatch) {
      const { getMockUser } = await import("./mock-auth");
      ctx.user = getMockUser(mockUserMatch[1]) || undefined;
      return ctx;
    }
  }

  try {
    ctx.user = await authenticateRequestOrCreate(opts.req.headers);
  } catch (err: any) {
    logger.error("context", `Auth error: ${err.message}`, err);
  }
  return ctx;
}
