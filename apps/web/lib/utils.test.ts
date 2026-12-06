import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("keeps a project text size when a text colour follows it", () => {
    expect(cn("text-label", "text-text")).toBe("text-label text-text");
    expect(cn("text-caption text-text-muted", "text-bg")).toBe("text-caption text-bg");
    expect(cn("text-13", "text-danger")).toBe("text-13 text-danger");
  });

  it("lets a later size replace an earlier one, project sizes included", () => {
    expect(cn("text-13", "text-xs")).toBe("text-xs");
    expect(cn("text-sm", "text-label")).toBe("text-label");
  });

  it("lets a later radius replace an earlier one", () => {
    expect(cn("rounded-control", "rounded-panel")).toBe("rounded-panel");
    expect(cn("rounded-panel", "rounded-none")).toBe("rounded-none");
  });

  it("drops falsy entries", () => {
    expect(cn("flex", false, undefined, null, "gap-1")).toBe("flex gap-1");
  });
});
