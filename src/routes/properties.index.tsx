import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { CATEGORIES, LOCATIONS, PROPERTIES } from "@/lib/data";
import { PageHero } from "@/components/site/Layout";
import { PropertyCard } from "@/components/site/PropertyCard";
import { useFavorites } from "@/lib/favorites";

const search = z.object({
  location: z.string().optional(),
  type: z.string().optional(),
  mode: z.enum(["buy", "rent"]).optional(),
  price: z.string().optional(),
  sort: z.enum(["featured", "price-asc", "price-desc", "size-desc"]).optional(),
  saved: z.boolean().optional(),
});

export const Route = createFileRoute("/properties/")({
  validateSearch: search,
  head: () => ({
    meta: [
      { title: "Properties for Sale & Rent — Thornvell Assets Realty" },
      { name: "description", content: "Browse luxury homes, apartments, commercial properties, estates, land and investment properties." },
      { property: "og:title", content: "Properties — Thornvell Assets Realty" },
      { property: "og:description", content: "Search and filter our property collection." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Properties,
});

function Properties() {
  const s = Route.useSearch();
  const nav = useNavigate({ from: "/properties/" });
  const { favs } = useFavorites();
  const set = (patch: Record<string, unknown>) => nav({ search: (prev) => ({ ...prev, ...patch }) as never, replace: true });

  const [min, max] = (s.price ?? "-").split("-").map((x) => (x ? Number(x) : undefined));
  let list = PROPERTIES.filter(
    (p) =>
      (!s.location || p.location === s.location) &&
      (!s.type || p.category === s.type) &&
      (!s.mode || p.mode === s.mode) &&
      (min === undefined || p.price >= min) &&
      (max === undefined || p.price <= max) &&
      (!s.saved || favs.includes(p.id)),
  );
  if (s.sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
  if (s.sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
  if (s.sort === "size-desc") list = [...list].sort((a, b) => b.size - a.size);

  const sel = "border border-input bg-card px-4 py-3 text-sm text-navy outline-none focus:border-gold";
  const title = s.mode === "buy" ? "Properties to Buy" : s.mode === "rent" ? "Properties to Rent" : "Explore Exceptional Properties.";

  return (
    <>
      <PageHero eyebrow="Properties" title={title}>All listings currently shown are clearly marked demonstration listings until verified properties are added.</PageHero>
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-wrap gap-3">
          <select aria-label="Location" className={sel} value={s.location ?? ""} onChange={(e) => set({ location: e.target.value || undefined })}>
            <option value="">Any location</option>{LOCATIONS.map((l) => <option key={l}>{l}</option>)}
          </select>
          <select aria-label="Property type" className={sel} value={s.type ?? ""} onChange={(e) => set({ type: e.target.value || undefined })}>
            <option value="">All types</option>{CATEGORIES.map((l) => <option key={l}>{l}</option>)}
          </select>
          <select aria-label="Buy or rent" className={sel} value={s.mode ?? ""} onChange={(e) => set({ mode: e.target.value || undefined })}>
            <option value="">Buy or rent</option><option value="buy">Buy</option><option value="rent">Rent</option>
          </select>
          <select aria-label="Price range" className={sel} value={s.price ?? ""} onChange={(e) => set({ price: e.target.value || undefined })}>
            <option value="">Any price</option><option value="0-500000">Up to $500k</option><option value="500000-2000000">$500k – $2M</option><option value="2000000-">$2M+</option>
          </select>
          <select aria-label="Sort" className={sel} value={s.sort ?? "featured"} onChange={(e) => set({ sort: e.target.value })}>
            <option value="featured">Featured</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="size-desc">Largest first</option>
          </select>
          <label className="flex items-center gap-2 px-2 text-sm text-navy"><input type="checkbox" checked={!!s.saved} onChange={(e) => set({ saved: e.target.checked || undefined })} className="accent-gold" /> Saved only ({favs.length})</label>
          <button onClick={() => nav({ search: {} as never })} className="px-2 text-xs font-semibold uppercase tracking-widest text-slate hover:text-gold">Clear</button>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">{list.length} {list.length === 1 ? "property" : "properties"} found</p>
        <div className="mt-6 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => <PropertyCard key={p.id} p={p} />)}
        </div>
        {list.length === 0 && <p className="py-20 text-center font-display text-2xl text-navy">No properties match your search — try adjusting the filters.</p>}
      </section>
    </>
  );
}
