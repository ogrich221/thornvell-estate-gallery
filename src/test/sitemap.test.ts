import { describe, expect, it } from "vitest";
import { getRouter } from "@/router";
import { isSitemapRouteIncluded, sitemapStaticPaths, sitemapXML } from "@/lib/sitemap";

describe("Public sitemap", () => {
  it("discovers public pages from the router without including property detail routes", () => {
    const router = getRouter();
    expect(sitemapStaticPaths(router)).toEqual([
      "/", "/about", "/contact", "/insights", "/properties", "/sell",
    ]);
    expect(isSitemapRouteIncluded(router.routesById["/properties/$id"])).toBe(false);
    expect(isSitemapRouteIncluded(router.routesById["/sitemap.xml"])).toBe(false);
  });

  it("uses the primary domain without invented modification dates", () => {
    const xml = sitemapXML("https://thornvellassests.click", [{ path: "/" }, { path: "/about" }]);
    expect(xml).toContain("<loc>https://thornvellassests.click/</loc>");
    expect(xml).toContain("<loc>https://thornvellassests.click/about</loc>");
    expect(xml).not.toContain("<lastmod>");
  });
});