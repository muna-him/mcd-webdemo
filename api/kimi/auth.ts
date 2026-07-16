import { supabaseAdmin } from "../lib/supabase";
import { verifySupabaseToken } from "./session";
import { findUserByUnionId, upsertUser } from "../queries/users";
import { Errors } from "@contracts/errors";
import { logger } from "../lib/logger";

export async function authenticateRequest(headers: Headers) {
  const token = extractToken(headers);
  if (!token) {
    throw Errors.forbidden("Invalid authentication token.");
  }

  const claim = await verifySupabaseToken(token);
  if (!claim) {
    throw Errors.forbidden("Invalid authentication token.");
  }

  const user = await findUserByUnionId(claim.sub);
  if (!user) {
    throw Errors.forbidden("User not found. Please re-login.");
  }
  return user;
}

export async function authenticateRequestOrCreate(headers: Headers) {
  const token = extractToken(headers);
  if (!token) {
    logger.warn("auth", "No token found in request");
    return undefined;
  }

  const claim = await verifySupabaseToken(token);
  if (!claim) {
    logger.warn("auth", "JWT verification failed");
    return undefined;
  }

  try {
    const user = await findUserByUnionId(claim.sub);
    if (!user) {
      logger.info("auth", `User not found for sub=${claim.sub}, creating...`);
      await upsertUser({
        unionId: claim.sub,
        email: claim.email ?? null,
        name: claim.email?.split("@")[0] ?? null,
        lastSignInAt: new Date(),
      });
      const created = await findUserByUnionId(claim.sub);
      if (!created) {
        logger.error("auth", `Failed to find user after upsert for sub=${claim.sub}`);
        return undefined;
      }
      return created;
    }
    return user;
  } catch (err: any) {
    logger.error("auth", `DB error for sub=${claim.sub}: ${err.message}`, err);
    return undefined;
  }
}

function extractToken(headers: Headers): string | null {
  // 1. Try Authorization header first (frontend sends Bearer token)
  const authHeader = headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    return authHeader.slice(7);
  }
  // 2. Fallback: sb-access-token cookie
  const cookieHeader = headers.get("cookie") || "";
  const match = cookieHeader.match(/sb-access-token=([^;]+)/);
  return match ? match[1] : null;
}
