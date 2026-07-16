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
    return undefined;
  }

  const claim = await verifySupabaseToken(token);
  if (!claim) {
    return undefined;
  }

  const user = await findUserByUnionId(claim.sub);
  if (!user) {
    await upsertUser({
      unionId: claim.sub,
      email: claim.email ?? null,
      name: claim.email?.split("@")[0] ?? null,
      lastSignInAt: new Date(),
    });
    return findUserByUnionId(claim.sub);
  }
  return user;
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
