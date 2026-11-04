import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Layout";
import { EnquiryForm } from "@/components/site/EnquiryForm";

export const Route = createFileRoute("/sell")({
  head: () => ({
    meta: [
      { title: "Sell or List Your Property — Thornvell Assets Realty" },
      { name: "description", content: "List your property with Thornvell Assets Realty for careful presentation and transparent guidance." },
      { property: "og:title", content: "Sell With Thornvell Assets Realty" },
      { property: "og:description", content: "Careful presentation, transparent guidance, dedicated support." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <>
      <PageHero eyebrow="Sell With Us" title="Present Your Property With Confidence.">Tell us about your property and an advisor will contact you to discuss valuation, presentation and next steps.</PageHero>
      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-20 lg:grid-cols-[1fr_1.5fr]">
        <ol className="space-y-8">
          {[["Share details", "Tell us about the property, its location and your goals."], ["Consultation", "We discuss pricing, presentation and verification requirements."], ["Listing", "Your property is carefully photographed and presented."], ["Completion", "We support you through offers, documentation and handover."]].map(([t, d], i) => (
            <li key={t} className="flex gap-5"><span className="font-display text-3xl text-gold">0{i + 1}</span><div><h3 className="text-xl text-navy">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p></div></li>
          ))}
        </ol>
        <EnquiryForm defaultService="Sell / List a Property" />
      </section>
    </>
  ),
});
