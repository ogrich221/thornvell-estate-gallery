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
  it("keeps every recorded property in the catalogue", () => {
    const ids = new Set(PROPERTIES.map((p) => p.id));
    for (const id of Object.keys(BEFORE)) {
      expect(ids.has(id as (typeof PROPERTIES)[number]["id"]), id).toBe(true);
    }
  });

  it("sits 25% above the previous price for every recorded property", () => {
    for (const [id, before] of Object.entries(BEFORE)) {
      const p = PROPERTIES.find((x) => x.id === id);
      if (!p) throw new Error(`missing property ${id}`);
      expect(p.price, id).toBe(Math.round(before * 1.25));
    }
  });
});
