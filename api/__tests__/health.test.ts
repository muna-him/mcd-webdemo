import { describe, expect, it } from "vitest";
import app from "../app";

describe("API observability", () => {
  it("returns a request ID and health status", async () => {
    const response = await app.fetch(new Request("http://localhost/api/health"));
    const body = (await response.json()) as {
      service: string;
      rateLimitBackend: string;
      database: string;
    };

    expect(response.status).toBe(200);
    expect(response.headers.get("x-request-id")).toBeTruthy();
    expect(body.service).toBe("api");
    expect(body.rateLimitBackend).toBe("memory");
  });

  it("preserves a caller-provided request ID", async () => {
    const response = await app.fetch(new Request("http://localhost/api/ping", {
      headers: { "x-request-id": "test-request-123" },
    }));

    expect(response.headers.get("x-request-id")).toBe("test-request-123");
  });
});