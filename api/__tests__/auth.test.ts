import { describe, expect, it, vi } from "vitest";

const { jwtVerifyMock, createRemoteJWKSetMock } = vi.hoisted(() => ({
  jwtVerifyMock: vi.fn(),
  createRemoteJWKSetMock: vi.fn(() => ({})),
}));

vi.mock("jose", () => ({
  jwtVerify: jwtVerifyMock,
  createRemoteJWKSet: createRemoteJWKSetMock,
}));

import { hasRole } from "../middleware";
import { verifySupabaseToken } from "../kimi/session";

describe("authorization", () => {
  it("allows only the requested role", () => {
    expect(hasRole({ role: "admin" }, "admin")).toBe(true);
    expect(hasRole({ role: "user" }, "admin")).toBe(false);
    expect(hasRole(undefined, "admin")).toBe(false);
  });
});

describe("Supabase token validation", () => {
  it("passes project issuer and authenticated audience to jose", async () => {
    jwtVerifyMock.mockResolvedValueOnce({
      payload: { sub: "user-1", email: "user@example.com" },
    });

    const result = await verifySupabaseToken("token");
    const options = jwtVerifyMock.mock.calls[0][2];

    expect(result).toEqual({ sub: "user-1", email: "user@example.com" });
    expect(options.algorithms).toEqual(["ES256", "HS256", "RS256"]);
    expect(options.audience).toBe("authenticated");
    expect(options.issuer).toMatch(/\/auth\/v1$/);
  });

  it("rejects tokens without a subject or with verifier errors", async () => {
    jwtVerifyMock.mockResolvedValueOnce({ payload: {} });
    expect(await verifySupabaseToken("missing-sub")).toBeNull();

    jwtVerifyMock.mockRejectedValueOnce(new Error("invalid token"));
    expect(await verifySupabaseToken("invalid")).toBeNull();
  });
});
