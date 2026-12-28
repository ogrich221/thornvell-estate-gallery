import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Layout";
import { ARTICLES } from "@/lib/data";
import { ArticleCard } from "@/components/site/Shared";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/insights/")({
  staticData: { sitemap: true },
  head: ({ match: { context: { t } } }) => ({
    meta: [
      { title: `${t.nav.insights} — Thornvell Assets Realty` },
      { name: "description", content: t.insights.title },
      { property: "og:title", content: `${t.nav.insights} — Thornvell Assets Realty` },
      { property: "og:description", content: t.insights.title },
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
      <PageHero title={t.insights.title} />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 lg:grid-cols-3">
        {ARTICLES.map((a) => <ArticleCard key={a.slug} a={a} />)}
      </section>
    </>
  );
}
