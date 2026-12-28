import { describe, expect, it } from "vitest";

import { PROPERTIES } from "@/lib/data";

// Every listing price was raised by 25% on 2026-12-28. These are the values before
// that change, so a price drifting off by anything other than a quarter fails here.
const BEFORE: Record<string, number> = {
  "hillcrest-residence": 2450000,
  "skyline-penthouse": 8500,
  "meridian-tower": 32000,
  "ashford-park-estate": 1150000,
  "valley-view-plot": 380000,
  "linden-apartments": 5200000,
  "willow-house": 12000,
  "garnet-townhouse": 3900000,
  "harbour-apartment": 1280000,
  "marlowe-shop": 9500,
};

describe("Property prices", () => {
  it("lists every property once in the before table", () => {
    expect(PROPERTIES.map((p) => p.id).sort()).toEqual(Object.keys(BEFORE).sort());
  });

  it("sits 25% above the previous price for every property", () => {
    for (const p of PROPERTIES) {
      const before = BEFORE[p.id];
      if (before === undefined) throw new Error(`no previous price recorded for ${p.id}`);
      expect(p.price, p.id).toBe(Math.round(before * 1.25));
    }
  });
});
