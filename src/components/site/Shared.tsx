import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ARTICLES, CONTACT } from "@/lib/data";
import { cn } from "@/lib/utils";
import { formatDate, useI18n } from "@/lib/i18n";

export function ContactDetails() {
  const { t } = useI18n();
  return (
    <p className="text-sm">
      <span className="block font-semibold text-ink">{t.common.team}</span>
      <a href={`mailto:${CONTACT.email}`} className="mt-1 block break-all text-ink underline decoration-gold decoration-2 underline-offset-4">{CONTACT.email}</a>
    </p>
  );
}

export function ArticleCard({ a, size }: { a: (typeof ARTICLES)[number]; size?: "lead" | "row" }) {
  const { t, lang } = useI18n();
  const [category, title, intro] = t.articles[a.slug];
  const lead = size === "lead";
  const row = size === "row";
  return (
    <article className={cn("group", row && "lg:grid lg:grid-cols-[2fr_3fr] lg:gap-6")}>
      <div className={lead ? "aspect-[16/10] overflow-hidden" : "aspect-[4/3] overflow-hidden"}><img src={a.image} alt="" loading="lazy" width={1200} height={800} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
      <div>
      <p className={cn("mt-5 text-sm text-muted-foreground", row && "lg:mt-0")}>{category}, {formatDate(a.date, lang)}</p>
      <h3 className={lead ? "mt-2 text-3xl leading-tight text-ink md:text-4xl" : "mt-2 text-2xl leading-snug text-ink"}>{title}</h3>
      <p className="mt-3 max-w-prose text-muted-foreground">{intro}</p>
      <Link to="/insights/$slug" params={{ slug: a.slug }} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4">{t.common.read} <ArrowRight size={14} className="rtl:rotate-180" /></Link>
      </div>
    </article>
  );
}
