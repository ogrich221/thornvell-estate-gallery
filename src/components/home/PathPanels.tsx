import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { IMAGES } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Four photographs, one per intention. The one being considered opens up. */
export function PathPanels() {
  const { t } = useI18n();
  const h = t.home;
  const [active, setActive] = useState(0);
  const panels = [
    { image: IMAGES.hero, label: t.nav.buy, text: h.buy, link: { to: "/properties", search: { mode: "buy" } } },
    { image: IMAGES.apartment, label: t.nav.rent, text: h.rent, link: { to: "/properties", search: { mode: "rent" } } },
    { image: IMAGES.invest, label: h.investLabel, text: h.invest, link: { to: "/properties", search: { type: "investment" } } },
    { image: IMAGES.mansion, label: t.nav.sell, text: h.sell, link: { to: "/sell" } },
  ] as const;
  return (
    <div className="grid grid-cols-2 gap-1.5 md:flex md:h-[clamp(380px,54svh,620px)]">
      {panels.map((p, i) => (
        <Link
          key={p.image}
          {...p.link}
          onMouseEnter={() => setActive(i)}
          onFocus={() => setActive(i)}
          className={cn(
            "group relative block aspect-[4/5] overflow-hidden bg-navy transition-[flex-grow] duration-700 ease-out focus-visible:outline-3 focus-visible:-outline-offset-6 focus-visible:outline-gold md:aspect-auto md:h-full md:min-w-0 md:basis-0",
            i === active ? "md:grow-[3.4]" : "md:grow",
          )}
        >
          <img src={p.image} alt="" width={1920} height={1088} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <span className="bg-photo-shade absolute inset-0" />
          <span className="absolute inset-x-0 bottom-0 block p-4 text-ivory md:p-6">
            <span className="flex items-center justify-between gap-2">
              <span className="font-display text-2xl leading-tight md:text-3xl">{p.label}</span>
              <ArrowRight size={20} className="shrink-0 text-gold rtl:rotate-180" aria-hidden />
            </span>
            <span className={cn("mt-2 block text-sm leading-snug text-ivory/90 md:h-10 md:w-72 md:transition-opacity md:duration-500", i === active ? "md:opacity-100" : "md:opacity-0")}>{p.text}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
