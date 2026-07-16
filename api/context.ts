import type { FetchCreateContextFnOptions } from "@trpc/server/adapters/fetch";
import type { User } from "@db/schema";
import { authenticateRequestOrCreate } from "./kimi/auth";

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
  } catch {
    // Auth failed — user stays undefined (normal for unauthenticated requests)
  }
  return ctx;
}
