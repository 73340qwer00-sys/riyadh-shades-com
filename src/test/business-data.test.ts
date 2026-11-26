import { describe, expect, it } from "vitest";
import { businessStructuredData } from "@/lib/seo";

describe("Structured business identity", () => {
  it("identifies the user's confirmed workshop rather than the deleted duplicates", () => {
    expect(businessStructuredData().address).toMatchObject({
      streetAddress: "الصناعيه القديم",
      postalCode: "14334",
      addressLocality: "الرياض",
      addressCountry: "SA",
    });
  });

  it("uses the supplied contact number in international format", () => {
    expect(businessStructuredData().telephone).toBe("+966546628580");
  });

  it("uses the current public domain for the business identity", () => {
    expect(businessStructuredData().url).toBe("https://riyadhawnings.app/");
    expect(businessStructuredData()["@id"]).toBe("https://riyadhawnings.app/#business");
  });
});