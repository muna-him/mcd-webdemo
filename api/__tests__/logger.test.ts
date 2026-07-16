import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { logger } from "../lib/logger";

describe("logger", () => {
  beforeEach(() => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    vi.spyOn(console, "warn").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("calls console.log for info level", () => {
    logger.info("test", "hello world");
    expect(console.log).toHaveBeenCalled();
  });

  it("calls console.warn for warn level", () => {
    logger.warn("test", "warning message");
    expect(console.warn).toHaveBeenCalled();
  });

  it("calls console.error for error level", () => {
    logger.error("test", "error occurred");
    expect(console.error).toHaveBeenCalled();
  });

  it("includes context in output", () => {
    logger.info("auth", "user logged in");
    const call = (console.log as any).mock.calls[0][0];
    expect(call).toContain("[auth]");
  });

  it("includes timestamp in output", () => {
    logger.info("test", "message");
    const call = (console.log as any).mock.calls[0][0];
    expect(call).toMatch(/\d{4}-\d{2}-\d{2}T/);
  });

  it("serializes data objects", () => {
    logger.info("test", "with data", { key: "value" });
    const call = (console.log as any).mock.calls[0][0];
    expect(call).toContain('"key":"value"');
  });
});
