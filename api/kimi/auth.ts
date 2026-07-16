import { supabaseAdmin } from "../lib/supabase";
import { verifySupabaseToken } from "./session";
import { findUserByUnionId, upsertUser } from "../queries/users";
import { Errors } from "@contracts/errors";
import { logger } from "../lib/logger";

export async function authenticateRequest(headers: Headers) {
  const cookieHeader = headers.get("cookie") || "";
  const token = extractSupabaseToken(cookieHeader);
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
  const cookieHeader = headers.get("cookie") || "";
  const token = extractSupabaseToken(cookieHeader);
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

function extractSupabaseToken(cookieHeader: string): string | null {
  const match = cookieHeader.match(/sb-access-token=([^;]+)/);
  return match ? match[1] : null;
}
