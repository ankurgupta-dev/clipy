import { describe, it, expect } from "vitest";
import { isHttpUrl } from "../src/schema.js";

describe("HTTP URL validation", () => {
  it("rejects URLs with missing slashes", () => {
    expect(isHttpUrl("https:example.com")).toBe(false);
    expect(isHttpUrl("http:/localhost")).toBe(false);
  });

  it("accepts valid HTTP and HTTPS URLs", () => {
    expect(isHttpUrl("https://example.com")).toBe(true);
    expect(isHttpUrl("http://localhost:8080")).toBe(true);
    expect(isHttpUrl("ftp://example.com")).toBe(false);
  });
});
