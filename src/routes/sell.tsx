import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Layout";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/sell")({
  staticData: { sitemap: true },
  head: ({ match: { context: { t } } }) => ({
    meta: [
      { title: `${t.nav.sell} — Thornvell Assets Realty` },
      { name: "description", content: t.sell.text },
      { property: "og:title", content: `${t.nav.sell} — Thornvell Assets Realty` },
      { property: "og:description", content: t.sell.text },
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
      <PageHero title={t.sell.title}>{t.sell.text}</PageHero>
      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-20 lg:grid-cols-[1fr_1.5fr]">
        <ol className="space-y-8">
          {t.sell.steps.map(([title, text], i) => (
            <li key={title} className="flex gap-5"><span className="font-display text-3xl text-ink/50">{i + 1}</span><div><h3 className="text-xl text-ink">{title}</h3><p className="mt-1 text-muted-foreground">{text}</p></div></li>
          ))}
        </ol>
        <EnquiryForm defaultService="Sell / List a Property" />
      </section>
    </>
  );
}
