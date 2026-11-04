import { Link } from "@tanstack/react-router";
import { Bath, BedDouble, Heart, MapPin, Maximize } from "lucide-react";
import { formatPrice, type Property } from "@/lib/data";
import { useFavorites } from "@/lib/favorites";
import { cn } from "@/lib/utils";
import { btn, DemoBadge } from "./ui";

export function PropertyCard({ p }: { p: Property }) {
  const { has, toggle } = useFavorites();
  const fav = has(p.id);
  return (
    <article className="group flex flex-col bg-card shadow-elegant transition-transform duration-500 hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={p.images[0]} alt={p.name} loading="lazy" width={1200} height={800} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute left-4 top-4 flex flex-col items-start gap-2">
          <span className="bg-navy px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-gold">{p.status}</span>
          <DemoBadge />
        </div>
        <button onClick={() => toggle(p.id)} aria-label={fav ? "Remove from favourites" : "Save to favourites"} aria-pressed={fav} className="absolute right-4 top-4 grid h-10 w-10 place-items-center bg-ivory/90 text-navy transition hover:bg-ivory">
          <Heart size={18} className={cn(fav && "fill-gold text-gold")} />
        </button>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow">{p.category}</p>
        <h3 className="mt-2 text-2xl text-navy">{p.name}</h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground"><MapPin size={14} /> {p.location}</p>
        <p className="mt-4 font-display text-2xl text-navy">{formatPrice(p)}</p>
        <div className="mt-4 flex gap-5 border-t border-border pt-4 text-sm text-muted-foreground">
          {p.beds > 0 && <span className="flex items-center gap-1.5"><BedDouble size={15} /> {p.beds}</span>}
          {p.baths > 0 && <span className="flex items-center gap-1.5"><Bath size={15} /> {p.baths}</span>}
          <span className="flex items-center gap-1.5"><Maximize size={15} /> {p.size.toLocaleString()} sq ft</span>
        </div>
        <Link to="/properties/$id" params={{ id: p.id }} className={btn({ variant: "outline", size: "sm", className: "mt-6" })}>View Property</Link>
      </div>
    </article>
  );
}
