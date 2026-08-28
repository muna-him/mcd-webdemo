import { describe, it, expect } from "vitest";
import {
  extensionForMimeType,
  hasValidFileSignature,
  isStorageConfigured,
} from "../lib/upload";

describe("upload", () => {
  it("isStorageConfigured reflects the configured storage environment", () => {
    expect(isStorageConfigured()).toBe(
      Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY),
    );
  });

  it("accepts valid signatures and rejects spoofed MIME types", () => {
    expect(hasValidFileSignature("image/png", Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))).toBe(true);
    expect(hasValidFileSignature("image/png", Buffer.from("not a png"))).toBe(false);
    expect(hasValidFileSignature("application/pdf", Buffer.from("%PDF-1.7"))).toBe(true);
  });

  it("uses a server-controlled extension", () => {
    expect(extensionForMimeType("image/jpeg")).toBe("jpg");
    expect(extensionForMimeType("text/html")).toBe("bin");
  });
});
