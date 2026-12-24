import { describe, it, expect, beforeEach } from "vitest";
import { readJSON, saveJSON } from "../src/storage.js";

describe("storage helpers", () => {
  beforeEach(() => localStorage.clear());

  it("saves and reads JSON values", () => {
    expect(saveJSON(localStorage, "sample", { active: true })).toBe(true);
    expect(readJSON(localStorage, "sample", {})).toEqual({ active: true });
  });

  it("returns fallback when key does not exist", () => {
    expect(readJSON(localStorage, "missing", [])).toEqual([]);
  });

  it("returns fallback for invalid JSON", () => {
    localStorage.setItem("broken", "{not-json");
    expect(readJSON(localStorage, "broken", "fallback")).toBe("fallback");
  });
});
