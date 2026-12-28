import { describe, expect, it } from "vitest";

import { openPoints } from "@/lib/checklist";
import { filterProperties } from "@/lib/data";
import { DICTS, LANGS } from "@/lib/i18n";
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
    expect(ids({ type: "commercial" })).toEqual(["meridian-tower", "marlowe-shop"]);
    expect(ids({ type: "villas", mode: "rent" })).toEqual([]);
  });
});
