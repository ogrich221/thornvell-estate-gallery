import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/site/Layout";
import { btn } from "@/components/site/ui";
import { ARTICLES } from "@/lib/data";
import { formatDate, useI18n } from "@/lib/i18n";
import { ARTICLE_BODIES } from "@/lib/i18n/articles";

export const Route = createFileRoute("/insights/$slug")({
  staticData: { sitemap: true },
  loader: async ({ params, context }) => {
    const article = ARTICLES.find((a) => a.slug === params.slug);
    if (!article) throw notFound();
    return { article, sections: (await ARTICLE_BODIES[context.lang]())[article.slug] };
  },
  head: ({ loaderData, match }) => {
    if (!loaderData) return { meta: [{ title: "Page not found — Thornvell Assets Realty" }, { name: "robots", content: "noindex" }] };
    const [, title, intro] = match.context.t.articles[loaderData.article.slug];
    return {
      meta: [
        { title: `${title} — Thornvell Assets Realty` },
        { name: "description", content: intro },
        { property: "og:title", content: title },
        { property: "og:description", content: intro },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: Missing,
  component: Page,
});

function Missing() {
  const { t } = useI18n();
  return <div className="px-6 py-48 text-center"><h1 className="text-4xl text-ink">{t.common.notFound}</h1><Link to="/insights" className={btn({ className: "mt-8" })}>{t.home.insightsLink}</Link></div>;
}

function Page() {
  const { t, lang } = useI18n();
  const { article, sections } = Route.useLoaderData();
  const [category, title, intro] = t.articles[article.slug];
  return (
    <article>
      <PageHero title={title ?? ""}>{intro}</PageHero>
      <div className="mx-auto max-w-7xl px-6 pb-24">
        <div className="flex flex-wrap items-center justify-between gap-x-6 py-6 text-sm">
          <Link to="/insights" className="inline-flex items-center gap-2 font-semibold text-ink hover:underline"><ArrowLeft size={14} className="rtl:rotate-180" /> {t.home.insightsLink}</Link>
          <p className="text-muted-foreground">{category}, {formatDate(article.date, lang)}</p>
        </div>
        <div className="grid gap-12 lg:grid-cols-[5fr_6fr] lg:gap-20">
          <img src={article.image} alt="" fetchPriority="high" width={1200} height={800} className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]" />
          <div className="max-w-prose space-y-10 lg:pt-4">
            {sections.map(([heading, text]) => (
              <section key={heading}>
                <h2 className="text-3xl leading-tight text-ink">{heading}</h2>
                <p className="mt-4 text-lg leading-relaxed text-foreground/80">{text}</p>
              </section>
            ))}
            <Link to="/contact" className={btn({ variant: "navy" })}>{t.common.advisor}</Link>
          </div>
        </div>
      </div>
    </article>
  );
}
