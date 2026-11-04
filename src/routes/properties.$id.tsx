import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Bath, BedDouble, Check, Heart, MapPin, Maximize, MessagesSquare } from "lucide-react";
import { CONTACT, formatPrice, PROPERTIES } from "@/lib/data";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { btn, DemoBadge } from "@/components/site/ui";
import { useFavorites } from "@/lib/favorites";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/properties/$id")({
  loader: ({ params }) => {
    const p = PROPERTIES.find((x) => x.id === params.id);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} — Thornvell Assets Realty` },
          { name: "description", content: loaderData.description },
          { property: "og:title", content: loaderData.name },
          { property: "og:description", content: loaderData.description },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Property not found — Thornvell Assets Realty" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="py-48 text-center"><h1 className="text-4xl text-navy">Property not found</h1><Link to="/properties" className={btn({ className: "mt-8" })}>Back to properties</Link></div>
  ),
  component: Detail,
});

function Detail() {
  const p = Route.useLoaderData();
  const [img, setImg] = useState(0);
  const { has, toggle } = useFavorites();
  const fav = has(p.id);
  const wa = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(`Hello, I'm interested in "${p.name}" (${p.location}).`)}`;
  const specs = [
    ["Category", p.category], ["Listing", p.mode === "buy" ? "For sale" : "For rent"], ["Status", p.status],
    ["Bedrooms", p.beds || "—"], ["Bathrooms", p.baths || "—"], ["Size", `${p.size.toLocaleString()} sq ft`],
  ];
  return (
    <div className="pt-28">
      <div className="mx-auto max-w-7xl px-6">
        <Link to="/properties" className="inline-flex items-center gap-2 py-6 text-xs font-semibold uppercase tracking-widest text-slate hover:text-gold"><ArrowLeft size={14} /> All properties</Link>
        <div className="grid gap-4 lg:grid-cols-[3fr_1fr]">
          <div className="relative aspect-[16/10] overflow-hidden">
            <img src={p.images[img]} alt={p.name} width={1200} height={800} className="h-full w-full object-cover" />
            <div className="absolute left-4 top-4"><DemoBadge /></div>
          </div>
          <div className="grid grid-cols-3 gap-4 lg:grid-cols-1">
            {p.images.map((src, i) => (
              <button key={i} onClick={() => setImg(i)} aria-label={`Show image ${i + 1}`} className={cn("aspect-[4/3] overflow-hidden border-2", i === img ? "border-gold" : "border-transparent opacity-70 hover:opacity-100")}>
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-16 py-16 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow">{p.category}</p>
            <h1 className="mt-3 text-4xl text-navy md:text-5xl">{p.name}</h1>
            <p className="mt-3 flex items-center gap-2 text-muted-foreground"><MapPin size={16} /> {p.location}</p>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <p className="font-display text-3xl text-navy">{formatPrice(p)}</p>
              <span className="bg-navy px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-gold">{p.status}</span>
            </div>
            <div className="mt-6 flex gap-6 text-sm text-muted-foreground">
              {p.beds > 0 && <span className="flex items-center gap-2"><BedDouble size={16} /> {p.beds} beds</span>}
              {p.baths > 0 && <span className="flex items-center gap-2"><Bath size={16} /> {p.baths} baths</span>}
              <span className="flex items-center gap-2"><Maximize size={16} /> {p.size.toLocaleString()} sq ft</span>
            </div>
            <p className="mt-8 leading-relaxed text-foreground/80">{p.description}</p>
            <h2 className="mt-12 text-2xl text-navy">Specifications</h2>
            <dl className="mt-5 grid grid-cols-2 gap-px bg-border md:grid-cols-3">
              {specs.map(([k, v]) => <div key={k as string} className="bg-background p-5"><dt className="eyebrow text-[10px]">{k}</dt><dd className="mt-1 text-navy">{v}</dd></div>)}
            </dl>
            <h2 className="mt-12 text-2xl text-navy">Features</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {p.features.map((f) => <li key={f} className="flex items-center gap-3 text-sm"><Check size={16} className="text-gold" /> {f}</li>)}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <button onClick={() => toggle(p.id)} className={btn({ variant: "outline", size: "sm" })} aria-pressed={fav}><Heart size={14} className={cn(fav && "fill-gold text-gold")} /> {fav ? "Saved" : "Save to favourites"}</button>
              <a href={wa} target="_blank" rel="noreferrer" className={btn({ variant: "navy", size: "sm" })}><MessagesSquare size={14} /> Enquire on WhatsApp</a>
            </div>
          </div>
          <div>
            <h2 className="mb-6 text-2xl text-navy">Enquire about this property</h2>
            <EnquiryForm defaultService={p.mode === "buy" ? "Property Sales" : "Property Rentals"} defaultMessage={`I'm interested in ${p.name} and would like more information.`} />
          </div>
        </div>
      </div>
    </div>
  );
}
