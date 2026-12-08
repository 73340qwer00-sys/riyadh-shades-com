import { describe, expect, it } from "vitest";
import { campaignKeywords, filterKeywords } from "@/lib/campaign-keywords";

describe("Campaign keyword filtering", () => {
  it("searches Arabic keyword text with spaces and diacritics", () => {
    const result = filterKeywords(campaignKeywords, "  تَرْكِيب   ساندوتش  ");
    expect(result.map((word) => word.text)).toEqual(["تركيب ساندوتش بانل"]);
  });
  it("includes multi-service words in each related service", () => {
    const result = filterKeywords(campaignKeywords, "", "panel");
    expect(result.some((word) => word.text === "مظلات سواتر سندوتش بانل الرياض")).toBe(true);
    expect(result.some((word) => word.text === "مظلات سيارات")).toBe(false);
  });
  it("combines search, service and status filters", () => {
    expect(
      filterKeywords(campaignKeywords, "المدينة", "screens", "paused").map((word) => word.text),
    ).toEqual(["مظلات وسواتر المدينة"]);
    expect(filterKeywords(campaignKeywords, "المدينة", "panel", "paused")).toEqual([]);
  });
  it("does not count paused or removed words as enabled eligible words", () => {
    expect(filterKeywords(campaignKeywords, "", "all", "eligible")).toHaveLength(30);
    expect(filterKeywords(campaignKeywords, "", "all", "rare")).toHaveLength(8);
    expect(filterKeywords(campaignKeywords, "", "all", "removed")).toHaveLength(1);
  });
});
