import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Layout";
import { ARTICLES } from "@/lib/data";
import { ArticleCard } from "@/components/site/Shared";

export const Route = createFileRoute("/insights")({
  head: () => ({
    meta: [
      { title: "Property Insights — Thornvell Assets Realty" },
      { name: "description", content: "Articles on real estate investment, home buying, commercial property, land and market education." },
      { property: "og:title", content: "Property Insights — Thornvell Assets Realty" },
      { property: "og:description", content: "Insights that move you forward." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <>
      <PageHero eyebrow="Insights" title="Insights That Move You Forward." />
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 lg:grid-cols-3">
        {ARTICLES.map((a) => <ArticleCard key={a.slug} a={a} />)}
      </section>
    </>
  ),
});
