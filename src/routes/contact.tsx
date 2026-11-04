import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Layout";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { ContactDetails } from "@/components/site/Shared";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Thornvell Assets Realty" },
      { name: "description", content: "Speak with a Thornvell Assets Realty advisor about buying, renting, selling or investing." },
      { property: "og:title", content: "Contact Thornvell Assets Realty" },
      { property: "og:description", content: "Let’s talk about your property goals." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <>
      <PageHero eyebrow="Contact" title="Let’s Talk About Your Property Goals.">Send an enquiry, call, or message us on WhatsApp. Client portal access is arranged by your advisor.</PageHero>
      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-20 lg:grid-cols-[1fr_1.5fr]">
        <ContactDetails />
        <EnquiryForm />
      </section>
    </>
  ),
});
