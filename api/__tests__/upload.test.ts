import { describe, it, expect } from "vitest";
import { isS3Configured } from "../lib/upload";

describe("upload", () => {
  it("isS3Configured returns false when env not set", () => {
    expect(isS3Configured()).toBe(false);
  });
});
