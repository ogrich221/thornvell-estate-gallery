import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { btn } from "@/components/site/ui";
import { formatPrice, locationOf, PROPERTIES } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const SHOWN = PROPERTIES.slice(0, 7);

/** A catalogue index: names and prices in a ledger, one large photograph beside it. */
export function ListingIndex() {
  const { t } = useI18n();
  const [active, setActive] = useState(0);
  return (
    <section className="bg-navy text-ivory">
      <div className="mx-auto max-w-[1440px] px-6 py-24 lg:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl leading-tight text-balance md:text-5xl">{t.home.listTitle}</h2>
            <p className="mt-4 text-ivory/75">{t.home.listNote}</p>
          </div>
          <Link to="/properties" search={{}} className={btn({ variant: "ghostLight" })}>{t.common.viewAll}</Link>
        </div>
        <div className="mt-14 grid gap-12 lg:grid-cols-[5fr_7fr]">
          <div className="relative hidden overflow-hidden lg:block">
            {SHOWN.map((p, i) => (
              <img key={p.id} src={p.images[0]} alt={i === active ? p.name : ""} loading="lazy" width={1200} height={800} className={cn("absolute inset-0 h-full w-full object-cover transition-opacity duration-500", i === active ? "opacity-100" : "opacity-0")} />
            ))}
            <span className="absolute bottom-0 start-0 bg-navy px-4 py-3 text-sm text-ivory">{t.common.demo}</span>
          </div>
          <ul className="flex flex-col justify-between border-t border-ivory/20">
            {SHOWN.map((p, i) => (
              <li key={p.id} className="flex-1 border-b border-ivory/20">
                <Link
                  to="/properties/$id"
                  params={{ id: p.id }}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={cn("grid h-full grid-cols-[88px_minmax(0,1fr)] items-center gap-x-5 gap-y-1 py-5 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-gold lg:grid-cols-[minmax(0,1fr)_auto]", i === active && "lg:text-gold")}
                >
                  <img src={p.images[0]} alt="" loading="lazy" width={176} height={176} className="row-span-2 aspect-square w-full object-cover lg:hidden" />
                  <span className="min-w-0">
                    <span className="block font-display text-2xl leading-tight md:text-3xl">{p.name}</span>
                    <span className="mt-1.5 flex flex-wrap gap-x-4 text-sm text-ivory/75"><span>{locationOf(p)}</span><span>{t.types[p.type]}</span></span>
                  </span>
                  <span className="lg:text-end">
                    <span className="block text-lg">{formatPrice(p, t)}</span>
                    <span className="mt-1 hidden text-sm text-ivory/75 lg:block">{t.status[p.status]}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
