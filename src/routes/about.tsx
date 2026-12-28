import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Layout";
import { btn } from "@/components/site/ui";
import { IMAGES } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: ({ match: { context: { t } } }) => ({
    meta: [
      { title: `${t.nav.about} — Thornvell Assets Realty` },
      { name: "description", content: t.about.p[0] ?? t.home.lead },
      { property: "og:title", content: `${t.nav.about} — Thornvell Assets Realty` },
      { property: "og:description", content: t.about.p[0] ?? t.home.lead },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { t } = useI18n();
  return (
    <>
      <PageHero title={t.common.tagline} />
      <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2">
        <img src={IMAGES.intro} alt="" loading="lazy" width={896} height={1152} className="aspect-[4/5] w-full object-cover" />
        <div className="space-y-6 leading-relaxed text-foreground/80">
          <h2 className="text-4xl text-ink">{t.about.title}</h2>
          {t.about.p.map((x) => <p key={x}>{x}</p>)}
          <Link to="/contact" className={btn({ variant: "navy" })}>{t.common.advisor}</Link>
        </div>
      </section>
    </>
  );
}
