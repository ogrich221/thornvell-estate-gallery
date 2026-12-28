import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Layout";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { ContactDetails } from "@/components/site/Shared";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: ({ match: { context: { t } } }) => ({
    meta: [
      { title: `${t.nav.contact} — Thornvell Assets Realty` },
      { name: "description", content: t.contact.text },
      { property: "og:title", content: `${t.nav.contact} — Thornvell Assets Realty` },
      { property: "og:description", content: t.contact.text },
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
      <PageHero title={t.contact.title}>{t.contact.text}</PageHero>
      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-20 lg:grid-cols-[1fr_1.5fr]">
        <ContactDetails />
        <EnquiryForm />
      </section>
    </>
  );
}
