import * as jose from "jose";
import { env } from "../lib/env";

let jwks: ReturnType<typeof jose.createRemoteJWKSet> | null = null;

function getJwks() {
  if (!jwks) {
    jwks = jose.createRemoteJWKSet(
      new URL(`${env.supabaseUrl}/auth/v1/.well-known/jwks.json`),
    );
  }
  return jwks;
}

export async function verifySupabaseToken(
  token: string,
): Promise<{ sub: string; email?: string } | null> {
  try {
    const { payload } = await jose.jwtVerify(token, getJwks(), {
      algorithms: ["ES256", "HS256", "RS256"],
      issuer: `${env.supabaseUrl}/auth/v1`,
      audience: "authenticated",
    });
    if (!payload.sub) return null;
    return { sub: payload.sub, email: payload.email as string | undefined };
  } catch {
    return null;
  }
}
