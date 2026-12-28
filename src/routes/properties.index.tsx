import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { LocationOptions, TypeOptions } from "@/components/site/FilterOptions";
import { filterProperties } from "@/lib/data";
import { PageHero } from "@/components/site/Layout";
import { PropertyCard } from "@/components/site/PropertyCard";
import { fill, useI18n } from "@/lib/i18n";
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
  staticData: { sitemap: true },
  validateSearch: search,
  head: ({ match: { context: { t } } }) => ({
    meta: [
      { title: `${t.nav.properties} — Thornvell Assets Realty` },
      { name: "description", content: t.home.lead },
      { property: "og:title", content: `${t.nav.properties} — Thornvell Assets Realty` },
      { property: "og:description", content: t.home.lead },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Properties,
});

function Properties() {
  const { t } = useI18n();
  const l = t.list;
  const s = Route.useSearch();
  const nav = useNavigate({ from: "/properties/" });
  const { favs } = useFavorites();
  const set = (patch: Record<string, unknown>) => nav({ search: (prev) => ({ ...prev, ...patch }) as never, replace: true });

  let list = filterProperties(s).filter((p) => !s.saved || favs.includes(p.id));
  if (s.sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
  if (s.sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
  if (s.sort === "size-desc") list = [...list].sort((a, b) => b.size - a.size);

  const sel = "border border-input bg-card px-4 py-3 text-sm text-ink outline-none focus:border-gold";
  const title = s.mode === "buy" ? l.buyTitle : s.mode === "rent" ? l.rentTitle : l.title;

  return (
    <>
      <PageHero title={title}>{l.text}</PageHero>
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-wrap gap-3">
          <select aria-label={t.search.location} className={sel} value={s.location ?? ""} onChange={(e) => set({ location: e.target.value || undefined })}>
            <LocationOptions />
          </select>
          <select aria-label={t.search.type} className={sel} value={s.type ?? ""} onChange={(e) => set({ type: e.target.value || undefined })}>
            <TypeOptions />
          </select>
          <select aria-label={t.search.mode} className={sel} value={s.mode ?? ""} onChange={(e) => set({ mode: e.target.value || undefined })}>
            <option value="">{t.search.mode}</option><option value="buy">{t.nav.buy}</option><option value="rent">{t.nav.rent}</option>
          </select>
          <select aria-label={t.search.price} className={sel} value={s.price ?? ""} onChange={(e) => set({ price: e.target.value || undefined })}>
            <option value="">{t.search.anyPrice}</option><option value="0-500000">{fill(t.search.upTo, { price: "$500k" })}</option><option value="500000-2000000">$500k – $2M</option><option value="2000000-">$2M+</option>
          </select>
          <select aria-label={l.sort} className={sel} value={s.sort ?? "featured"} onChange={(e) => set({ sort: e.target.value })}>
            <option value="featured">{l.featured}</option><option value="price-asc">{l.low}</option><option value="price-desc">{l.high}</option><option value="size-desc">{l.large}</option>
          </select>
          <label className="flex items-center gap-2 px-2 text-sm text-ink"><input type="checkbox" checked={!!s.saved} onChange={(e) => set({ saved: e.target.checked || undefined })} className="accent-gold" /> {fill(l.savedOnly, { n: favs.length })}</label>
          <button onClick={() => nav({ search: {} as never })} className="px-2 text-sm font-semibold text-ink hover:underline">{l.clear}</button>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">{fill(l.found, { n: list.length })}</p>
        <div className="mt-6 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => <PropertyCard key={p.id} p={p} />)}
        </div>
        {list.length === 0 && <p className="py-20 text-center font-display text-2xl text-ink">{l.none}</p>}
      </section>
    </>
  );
}
