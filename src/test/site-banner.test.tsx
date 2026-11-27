import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { SiteBanner } from "@/components/SiteLayout";
import { site } from "@/lib/site";

describe("Top announcement strip", () => {
  const html = renderToStaticMarkup(<SiteBanner />);

  it("shows the confirmed business name in the strip", () => {
    expect(html).toContain(site.name);
  });

  it("keeps the sandwich panel wording out of the strip", () => {
    expect(html).not.toContain("سندويتش");
    expect(site.banner.services.every((s) => !s.includes("سندويتش"))).toBe(true);
  });

  it("carries the contact number so the strip works as an ad", () => {
    expect(html).toContain(site.phone);
  });

  it("duplicates the items only for the loop, hiding the copy from screen readers", () => {
    expect(html.match(/aria-hidden="true"/g)?.length).toBeGreaterThan(0);
    expect(html.split(site.name).length - 1).toBe(2);
  });
});
