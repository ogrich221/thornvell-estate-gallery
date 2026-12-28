import { describe, expect, it } from "vitest";

import { openPoints } from "@/lib/checklist";
import { filterProperties, parsePropertySearch, withMinimumResults } from "@/lib/data";
import { DICTS, LANGS } from "@/lib/i18n";
import { ARTICLE_BODIES } from "@/lib/i18n/articles";
import { en } from "@/lib/i18n/en";

// Path of every text, with the placeholders it must keep.
function shape(value: unknown, path = ""): string[] {
  if (typeof value === "string") {
    expect(value.trim(), path).not.toBe("");
    return [`${path} ${(value.match(/\{\w+\}/g) ?? []).sort().join()}`];
  }
  return Object.entries(value as object).flatMap(([k, v]) => shape(v, `${path}/${k}`));
}

describe("languages", () => {
  it("offers 10 languages", () => {
    expect(LANGS).toHaveLength(10);
  });

  it.each(LANGS.map((l) => l.code))("has every text in %s", async (code) => {
    expect(shape(await DICTS[code]()).sort()).toEqual(shape(en).sort());
  });

  it.each(LANGS.map((l) => l.code))("has every full article in %s", async (code) => {
    expect(shape(await ARTICLE_BODIES[code]()).sort()).toEqual(shape(await ARTICLE_BODIES.en()).sort());
  });
});

describe("signing checklist", () => {
  it("asks only about the points not ticked", () => {
    expect(openPoints(["Title", "Survey", "Cost"], (i) => i === 1, "Help:", "Done")).toBe("Help:\n- Title\n- Cost");
    expect(openPoints(["Title"], () => true, "Help:", "Done")).toBe("Done");
  });
});

describe("property search", () => {
  it("finds by state, by city and by property group", () => {
    const ids = (f: Parameters<typeof filterProperties>[0]) => filterProperties(f).map((p) => p.id);
    expect(ids({ location: "New York" })).toEqual(["skyline-penthouse", "marlowe-shop"]);
    expect(ids({ location: "Seattle" })).toEqual(["linden-apartments"]);
    expect(ids({ location: "Dublin" })).toEqual(["dublin-ballsbridge-townhouse", "dublin-docklands-penthouse", "dublin-ifsc-offices"]);
    expect(ids({ type: "commercial" })).toEqual(["meridian-tower", "marlowe-shop", "dublin-ifsc-offices", "cork-st-patrick-shop"]);
    expect(ids({ type: "villas", mode: "rent" })).toEqual([]);
  });

  it("shows at least 5 properties when a search has fewer matches", () => {
    const galway = withMinimumResults(filterProperties({ location: "Galway" }), { location: "Galway" });
    expect(galway.length).toBeGreaterThanOrEqual(5);
    expect(galway[0]?.id).toBe("galway-bay-land");
    expect(galway.slice(0, 5).every((p) => p.state === "Ireland")).toBe(true);

    const empty = withMinimumResults(filterProperties({ type: "villas", mode: "rent" }), { type: "villas", mode: "rent" });
    expect(empty.length).toBe(5);
  });

  it("ignores filters a mistyped link gets wrong and keeps the right ones", () => {
    expect(parsePropertySearch({ mode: "foo", price: "abc", sort: "x", saved: "maybe", type: "castle", location: "Mars" })).toEqual({});
    expect(parsePropertySearch({ mode: "rent", location: "New York", price: "0-500000", saved: true })).toEqual({ mode: "rent", location: "New York", price: "0-500000", saved: true });
  });
});
