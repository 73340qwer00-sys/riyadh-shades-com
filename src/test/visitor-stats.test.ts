import { describe, expect, it } from "vitest";
import {
  getLast7RiyadhDateKeys,
  getRiyadhDateKey,
  isValidVisitorSessionId,
} from "@/lib/visitor-stats";

describe("Visitor stats helpers", () => {
  it("formats Riyadh local calendar dates as YYYY-MM-DD", () => {
    // 2026-12-08T22:30:00Z is 2026-12-09T01:30:00+03:00 in Asia/Riyadh.
    const utcLate = new Date("2026-12-08T22:30:00.000Z");
    expect(getRiyadhDateKey(utcLate)).toBe("2026-12-09");
  });

  it("returns 7 consecutive YYYY-MM-DD keys starting from today", () => {
    const keys = getLast7RiyadhDateKeys(new Date("2026-12-08T12:00:00.000Z"));
    expect(keys).toHaveLength(7);
    expect(keys[0]).toBe("2026-12-08");
    expect(keys[6]).toBe("2026-12-02");
  });

  it("validates anonymous visitor session IDs against rule constraints", () => {
    expect(isValidVisitorSessionId("vis_abc1234567")).toBe(true);
    expect(isValidVisitorSessionId("short")).toBe(false);
    expect(isValidVisitorSessionId("bad/../../id")).toBe(false);
  });
});
