import { Link } from "@tanstack/react-router";
import { Bath, BedDouble, Heart, MapPin, Maximize } from "lucide-react";
import { formatPrice, locationOf, type Property } from "@/lib/data";
import { useFavorites } from "@/lib/favorites";
import { fill, num, useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { btn, DemoBadge } from "./ui";

export function PropertyCard({ p }: { p: Property }) {
  const { t } = useI18n();
  const { has, toggle } = useFavorites();
  const fav = has(p.id);
  return (
    <article className="group flex flex-col bg-card shadow-elegant transition-transform duration-500 hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={p.images[0]} alt={p.name} loading="lazy" width={1200} height={800} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute start-4 top-4 flex flex-col items-start gap-2">
          <span className="bg-navy px-3 py-1 text-xs font-semibold text-gold">{t.status[p.status]}</span>
          <DemoBadge />
        </div>
        <button onClick={() => toggle(p.id)} aria-label={fav ? t.common.unsave : t.common.save} aria-pressed={fav} className="absolute end-4 top-4 grid h-11 w-11 place-items-center bg-ivory/90 text-navy transition hover:bg-ivory">
          <Heart size={18} className={cn(fav && "fill-gold text-gold")} />
        </button>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm text-muted-foreground">{t.types[p.type]}</p>
        <h3 className="mt-2 text-2xl text-ink">{p.name}</h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground"><MapPin size={14} /> {locationOf(p)}</p>
        <p className="mt-4 font-display text-2xl text-ink">{formatPrice(p, t)}</p>
        <div className="mt-4 flex gap-5 border-t border-border pt-4 text-sm text-muted-foreground">
          {p.beds > 0 && <span className="flex items-center gap-1.5"><BedDouble size={15} /> {p.beds}</span>}
          {p.baths > 0 && <span className="flex items-center gap-1.5"><Bath size={15} /> {p.baths}</span>}
          <span className="flex items-center gap-1.5"><Maximize size={15} /> {fill(t.common.sqft, { n: num(p.size) })}</span>
        </div>
        <Link to="/properties/$id" params={{ id: p.id }} className={btn({ variant: "outline", size: "sm", className: "mt-6" })}>{t.common.view}</Link>
      </div>
    </article>
  );
}
