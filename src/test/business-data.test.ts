import { describe, expect, it } from "vitest";
import { businessStructuredData } from "@/lib/seo";
import { site } from "@/lib/site";

describe("Structured business identity", () => {
  it("shows the business name, not the service wording, in the bold header text", () => {
    expect(`${site.brand.bold} ${site.brand.accent}`).toBe(site.name);
  });

  it("identifies the user's confirmed workshop rather than the deleted duplicates", () => {
    expect(businessStructuredData().address).toMatchObject({
      streetAddress: "الصناعية القديمة",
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
