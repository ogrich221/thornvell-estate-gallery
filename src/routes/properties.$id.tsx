import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Bath, BedDouble, Check, Heart, MapPin, Maximize, Mail } from "lucide-react";
import { CONTACT, formatPrice, locationOf, PROPERTIES } from "@/lib/data";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { btn, DemoBadge } from "@/components/site/ui";
import { fill, num, useI18n } from "@/lib/i18n";
import { useFavorites } from "@/lib/favorites";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/properties/$id")({
  staticData: { sitemap: false },
  loader: ({ params }) => {
    const p = PROPERTIES.find((x) => x.id === params.id);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData, match }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} — Thornvell Assets Realty` },
          { name: "description", content: match.context.t.properties[loaderData.id][0] },
          { property: "og:title", content: loaderData.name },
          { property: "og:description", content: match.context.t.properties[loaderData.id][0] },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Property not found — Thornvell Assets Realty" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: Missing,
  component: Detail,
});

function Missing() {
  const { t } = useI18n();
  return <div className="px-6 py-48 text-center"><h1 className="text-4xl text-ink">{t.detail.missing}</h1><Link to="/properties" className={btn({ className: "mt-8" })}>{t.detail.all}</Link></div>;
}

function Detail() {
  const { t } = useI18n();
  const d = t.detail;
  const p = Route.useLoaderData();
  const [img, setImg] = useState(0);
  const { has, toggle } = useFavorites();
  const fav = has(p.id);
  const [description, ...features] = t.properties[p.id];
  const interest = fill(d.message, { name: p.name });
  const mail = `mailto:${CONTACT.email}?subject=${encodeURIComponent(p.name)}&body=${encodeURIComponent(interest)}`;
  const specs = [
    [d.category, t.types[p.type]], [d.listing, p.mode === "buy" ? d.forSale : d.forRent], [d.status, t.status[p.status]],
    [d.bedrooms, p.beds || "—"], [d.bathrooms, p.baths || "—"], [d.size, fill(t.common.sqft, { n: num(p.size) })],
  ];
  return (
    <div className="pt-4">
      <div className="mx-auto max-w-7xl px-6">
        <Link to="/properties" className="inline-flex items-center gap-2 py-6 text-sm font-semibold text-ink hover:underline"><ArrowLeft size={14} className="rtl:rotate-180" /> {d.all}</Link>
        <div className="grid gap-4 lg:grid-cols-[3fr_1fr]">
          <div className="relative aspect-[16/10] overflow-hidden">
            <img src={p.images[img]} alt={p.name} width={1200} height={800} className="h-full w-full object-cover" />
            <div className="absolute start-4 top-4"><DemoBadge /></div>
          </div>
          <div className="grid grid-cols-3 gap-4 lg:grid-cols-1">
            {p.images.map((src, i) => (
              <button key={i} onClick={() => setImg(i)} aria-label={fill(d.image, { n: i + 1 })} className={cn("aspect-[4/3] overflow-hidden border-2", i === img ? "border-gold" : "border-transparent opacity-70 hover:opacity-100")}>
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-16 py-16 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-sm text-muted-foreground">{t.types[p.type]}</p>
            <h1 className="mt-3 text-4xl text-ink md:text-5xl">{p.name}</h1>
            <p className="mt-3 flex items-center gap-2 text-muted-foreground"><MapPin size={16} /> {locationOf(p)}</p>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <p className="font-display text-3xl text-ink">{formatPrice(p, t)}</p>
              <span className="bg-navy px-3 py-1 text-xs font-semibold text-gold">{t.status[p.status]}</span>
            </div>
            <div className="mt-6 flex gap-6 text-sm text-muted-foreground">
              {p.beds > 0 && <span className="flex items-center gap-2"><BedDouble size={16} /> {fill(t.common.beds, { n: p.beds })}</span>}
              {p.baths > 0 && <span className="flex items-center gap-2"><Bath size={16} /> {fill(t.common.baths, { n: p.baths })}</span>}
              <span className="flex items-center gap-2"><Maximize size={16} /> {fill(t.common.sqft, { n: num(p.size) })}</span>
            </div>
            <p className="mt-8 leading-relaxed text-foreground/80">{description}</p>
            <h2 className="mt-12 text-2xl text-ink">{d.specs}</h2>
            <dl className="mt-5 grid grid-cols-2 gap-px bg-border md:grid-cols-3">
              {specs.map(([k, v]) => <div key={k as string} className="bg-background p-5"><dt className="text-sm text-muted-foreground">{k}</dt><dd className="mt-1 text-ink">{v}</dd></div>)}
            </dl>
            <h2 className="mt-12 text-2xl text-ink">{d.features}</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {features.map((f) => <li key={f} className="flex items-center gap-3 text-sm"><Check size={16} className="text-gold" /> {f}</li>)}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <button onClick={() => toggle(p.id)} className={btn({ variant: "outline", size: "sm" })} aria-pressed={fav}><Heart size={14} className={cn(fav && "fill-gold text-gold")} /> {fav ? t.common.saved : t.common.save}</button>
              <a href={mail} className={btn({ variant: "navy", size: "sm" })}><Mail size={14} /> {d.byEmail}</a>
            </div>
          </div>
          <div>
            <h2 className="mb-6 text-2xl text-ink">{d.enquire}</h2>
            <EnquiryForm key={interest} defaultService={p.mode === "buy" ? "Property Sales" : "Property Rentals"} defaultMessage={interest} />
          </div>
        </div>
      </div>
    </div>
  );
}
