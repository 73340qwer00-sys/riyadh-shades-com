import { describe, expect, it } from "vitest";
import { blogPosts, getBlogPost } from "@/lib/blog";
import { servicePages } from "@/lib/services";

describe("Blog coverage", () => {
  it("has unique slugs and valid lookups for every article", () => {
    const slugs = blogPosts.map((post) => post.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const post of blogPosts) {
      expect(getBlogPost(post.slug)?.title).toBe(post.title);
      expect(post.sections.length).toBeGreaterThan(0);
    }
  });

  it("covers all service pages and sandwich panel page with dedicated articles", () => {
    const coveredPaths = new Set(blogPosts.map((post) => post.servicePath));
    for (const service of servicePages) {
      expect(coveredPaths.has(service.path)).toBe(true);
    }
    expect(coveredPaths.has("/sandwich-panel-riyadh")).toBe(true);
  });
});
