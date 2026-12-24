import { describe, it, expect } from "vitest";
import { cleanSearch, cleanNote, isValidCategory, isValidBookmarkList } from "../src/validation.js";

describe("input validation", () => {
  it("trims search text and limits it to 60 characters", () => {
    expect(cleanSearch("  design  ")).toBe("design");
    expect(cleanSearch("x".repeat(70))).toHaveLength(60);
  });

  it("rejects non-string search values safely", () => {
    expect(cleanSearch(null)).toBe("");
  });

  it("limits notes to 240 characters", () => {
    expect(cleanNote("hello")).toBe("hello");
    expect(cleanNote("n".repeat(250))).toHaveLength(240);
  });

  it("accepts only known categories", () => {
    expect(isValidCategory("Design")).toBe(true);
    expect(isValidCategory("Unknown")).toBe(false);
  });

  it("validates bookmark IDs against known tasks", () => {
    expect(isValidBookmarkList(["t1", "t2"], ["t1", "t2"])).toBe(true);
    expect(isValidBookmarkList(["fake"], ["t1", "t2"])).toBe(false);
    expect(isValidBookmarkList("t1", ["t1"])).toBe(false);
  });
});
