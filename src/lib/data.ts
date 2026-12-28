import home from "@/assets/p-home.jpg";
import apartment from "@/assets/p-apartment.jpg";
import commercial from "@/assets/p-commercial.jpg";
import estate from "@/assets/p-estate.jpg";
import land from "@/assets/p-land.jpg";
import invest from "@/assets/p-invest.jpg";
import hero from "@/assets/hero.jpg";
import intro from "@/assets/intro.jpg";
import cta from "@/assets/cta.jpg";
import interior from "@/assets/interior.jpg";
import mansion from "@/assets/mansion.jpg";
import headquarters from "@/assets/headquarters.jpg";
import townhouse from "@/assets/p-townhouse.jpg";
import marina from "@/assets/p-marina.jpg";
import shop from "@/assets/p-shop.jpg";
import { fill, num } from "@/lib/i18n";
import type { Dict } from "@/lib/i18n/en";

export type PropertyType = keyof Dict["types"];
export type TypeGroup = keyof Dict["typeGroups"];

export const TYPE_GROUPS: Record<TypeGroup, PropertyType[]> = {
  residential: ["villas", "mansions", "penthouses", "apartments", "townhouses", "gated"],
  commercial: ["offices", "shops"],
  investment: ["buildings", "land"],
};

export type Property = {
  id: keyof Dict["properties"];
  name: string;
  city: string;
  state: string;
  type: PropertyType;
  mode: "buy" | "rent";
  price: number;
  beds: number;
  baths: number;
  size: number;
  status: "Available" | "Under Offer" | "Coming Soon";
  images: string[];
};

export const PROPERTIES: Property[] = [
  { id: "hillcrest-residence", name: "The Hillcrest Residence", city: "Malibu", state: "California", type: "villas", mode: "buy", price: 3062500, beds: 5, baths: 6, size: 6200, status: "Available", images: [hero, interior, cta] },
  { id: "skyline-penthouse", name: "Skyline Penthouse", city: "Manhattan", state: "New York", type: "penthouses", mode: "rent", price: 10625, beds: 3, baths: 3, size: 2400, status: "Available", images: [apartment, interior, invest] },
  { id: "meridian-tower", name: "Meridian Office Tower", city: "Chicago", state: "Illinois", type: "offices", mode: "rent", price: 40000, beds: 0, baths: 8, size: 18000, status: "Under Offer", images: [commercial, invest] },
  { id: "ashford-park-estate", name: "Ashford Park Estate", city: "Austin", state: "Texas", type: "gated", mode: "buy", price: 1437500, beds: 4, baths: 4, size: 4100, status: "Available", images: [estate, home, interior] },
  { id: "valley-view-plot", name: "Valley View Land", city: "Asheville", state: "North Carolina", type: "land", mode: "buy", price: 475000, beds: 0, baths: 0, size: 43560, status: "Coming Soon", images: [land, estate] },
  { id: "linden-apartments", name: "Linden Court Apartments", city: "Seattle", state: "Washington", type: "buildings", mode: "buy", price: 6500000, beds: 24, baths: 24, size: 26000, status: "Available", images: [invest, apartment] },
  { id: "willow-house", name: "Willow Manor", city: "Greenwich", state: "Connecticut", type: "mansions", mode: "rent", price: 15000, beds: 5, baths: 5, size: 5400, status: "Available", images: [mansion, interior, home] },
  { id: "garnet-townhouse", name: "Garnet Row Townhouse", city: "Boston", state: "Massachusetts", type: "townhouses", mode: "buy", price: 4875000, beds: 4, baths: 3, size: 3100, status: "Available", images: [townhouse, interior] },
  { id: "harbour-apartment", name: "Harbor Walk Apartment", city: "Miami", state: "Florida", type: "apartments", mode: "buy", price: 1600000, beds: 2, baths: 2, size: 1450, status: "Available", images: [marina] },
  { id: "marlowe-shop", name: "Marlowe Corner Shop", city: "Brooklyn", state: "New York", type: "shops", mode: "rent", price: 11875, beds: 0, baths: 1, size: 1200, status: "Available", images: [shop] },
  { id: "dublin-ballsbridge-townhouse", name: "Ballsbridge Georgian Townhouse", city: "Dublin", state: "Ireland", type: "townhouses", mode: "buy", price: 2850000, beds: 4, baths: 4, size: 3600, status: "Available", images: [townhouse, interior] },
  { id: "dublin-docklands-penthouse", name: "Grand Canal Dock Penthouse", city: "Dublin", state: "Ireland", type: "penthouses", mode: "rent", price: 6800, beds: 3, baths: 3, size: 2250, status: "Available", images: [apartment, interior, marina] },
  { id: "dublin-ifsc-offices", name: "Liffey Quay Commercial Suites", city: "Dublin", state: "Ireland", type: "offices", mode: "rent", price: 28000, beds: 0, baths: 6, size: 14500, status: "Available", images: [commercial, invest] },
  { id: "cork-harbour-villa", name: "Blackrock Harbour Villa", city: "Cork", state: "Ireland", type: "villas", mode: "buy", price: 1750000, beds: 5, baths: 4, size: 4800, status: "Available", images: [hero, interior, home] },
  { id: "cork-st-patrick-shop", name: "St. Patrick’s Street Corner Retail", city: "Cork", state: "Ireland", type: "shops", mode: "rent", price: 7500, beds: 0, baths: 1, size: 1500, status: "Under Offer", images: [shop] },
  { id: "galway-bay-land", name: "Salthill Coastal Land", city: "Galway", state: "Ireland", type: "land", mode: "buy", price: 620000, beds: 0, baths: 0, size: 87120, status: "Available", images: [land, estate] },
  { id: "limerick-shannon-apartments", name: "Shannon Quarter Apartment Building", city: "Limerick", state: "Ireland", type: "buildings", mode: "buy", price: 4100000, beds: 18, baths: 18, size: 19500, status: "Available", images: [invest, apartment] },
  { id: "waterford-suir-estate", name: "Suir Valley Gated Estate", city: "Waterford", state: "Ireland", type: "gated", mode: "buy", price: 980000, beds: 4, baths: 3, size: 3750, status: "Coming Soon", images: [estate, home, interior] },
  { id: "kilkenny-nore-land", name: "Nore Valley Land", city: "Kilkenny", state: "Ireland", type: "land", mode: "buy", price: 540000, beds: 0, baths: 0, size: 130680, status: "Available", images: [land, estate] },
];

/** States with their cities, for the location menus. */
export const STATES = Array.from(new Set(PROPERTIES.map((p) => p.state)))
  .sort()
  .map((state) => ({ state, cities: Array.from(new Set(PROPERTIES.filter((p) => p.state === state).map((p) => p.city))) }));

const MODES = ["buy", "rent"] as const;
const SORTS = ["featured", "price-asc", "price-desc", "size-desc"] as const;
export const PRICE_BANDS = ["0-500000", "500000-2000000", "2000000-"] as const;

export type PropertySearch = { location?: string; type?: string; mode?: "buy" | "rent"; price?: string; sort?: (typeof SORTS)[number]; saved?: boolean };

/** Keeps the filters a link can really use, so a mistyped or shortened link still opens the full list. */
export function parsePropertySearch(raw: Record<string, unknown>): PropertySearch {
  const pick = <T extends string>(key: string, allowed: readonly T[]) => allowed.find((v) => v === raw[key]);
  const location = pick("location", STATES.flatMap((s) => [s.state, ...s.cities]));
  const type = pick("type", [...Object.keys(TYPE_GROUPS), ...Object.values(TYPE_GROUPS).flat()]);
  const mode = pick("mode", MODES);
  const price = pick("price", PRICE_BANDS);
  const sort = pick("sort", SORTS);
  return { ...(location && { location }), ...(type && { type }), ...(mode && { mode }), ...(price && { price }), ...(sort && { sort }), ...(raw["saved"] === true && { saved: true }) };
}

export const locationOf = (p: Property) => `${p.city}, ${p.state}`;

export type PropertyFilter = { location?: string | undefined; type?: string | undefined; mode?: "buy" | "rent" | undefined; price?: string | undefined };

/** location is a state or a city; type is one property type or a whole group. */
export function filterProperties(f: PropertyFilter) {
  const [min, max] = (f.price ?? "-").split("-").map((x) => (x ? Number(x) : undefined));
  const group = Object.entries(TYPE_GROUPS).find(([k]) => k === f.type)?.[1];
  return PROPERTIES.filter(
    (p) =>
      (!f.location || p.state === f.location || p.city === f.location) &&
      (!f.type || (group ? group.includes(p.type) : p.type === f.type)) &&
      (!f.mode || p.mode === f.mode) &&
      (min === undefined || p.price >= min) &&
      (max === undefined || p.price <= max),
  );
}

/** Ensures search results show at least `min` properties by appending the closest related listings. */
export function withMinimumResults(matches: Property[], f: PropertyFilter, min = 5): Property[] {
  if (matches.length >= min) return matches;
  const seen = new Set(matches.map((p) => p.id));
  const targetState = f.location ? (PROPERTIES.find((p) => p.city === f.location)?.state ?? f.location) : undefined;
  const targetGroup = f.type
    ? (Object.entries(TYPE_GROUPS).find(([k, types]) => k === f.type || types.includes(f.type as PropertyType))?.[1] ?? [])
    : [];
  const [pMin, pMax] = (f.price ?? "-").split("-").map((x) => (x ? Number(x) : undefined));
  const score = (p: Property) =>
    (targetState && (p.state === targetState || p.city === f.location) ? 4 : 0) +
    (f.mode && p.mode === f.mode ? 2 : 0) +
    (f.type && (p.type === f.type || targetGroup.includes(p.type)) ? 2 : 0) +
    (f.price && (pMin === undefined || p.price >= pMin) && (pMax === undefined || p.price <= pMax) ? 1 : 0);

  const related = PROPERTIES.filter((p) => !seen.has(p.id))
    .sort((a, b) => score(b) - score(a))
    .slice(0, min - matches.length);
  return [...matches, ...related];
}

export function formatPrice(p: Property, t: Dict) {
  const price = "$" + num(p.price);
  return p.mode === "rent" ? fill(t.common.month, { price }) : price;
}

export const ARTICLES: { slug: keyof Dict["articles"]; date: string; image: string }[] = [
  { slug: "investment-basics", date: "2026-10-21", image: invest },
  { slug: "first-home", date: "2026-10-08", image: home },
  { slug: "commercial", date: "2026-09-26", image: commercial },
  { slug: "land", date: "2026-09-12", image: land },
  { slug: "ownership", date: "2026-08-30", image: interior },
  { slug: "market", date: "2026-08-14", image: apartment },
];

export const IMAGES = { headquarters, hero, intro, cta, interior, mansion, apartment, invest };

export const CONTACT = { email: "contactourteam@thornvellassests.click" };
