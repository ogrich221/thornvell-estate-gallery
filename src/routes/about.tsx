import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/Layout";
import { btn } from "@/components/site/ui";
import { IMAGES } from "@/lib/data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Thornvell Assets Realty" },
      { name: "description", content: "A customer-focused real estate company helping individuals, families and investors make informed property decisions." },
      { property: "og:title", content: "About Thornvell Assets Realty" },
      { property: "og:description", content: "Building Value. Creating Legacies." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <>
      <PageHero eyebrow="About Us" title="Building Value. Creating Legacies." />
      <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2">
        <img src={IMAGES.intro} alt="Architectural detail" loading="lazy" width={896} height={1152} className="aspect-[4/5] w-full object-cover" />
        <div className="space-y-6 leading-relaxed text-foreground/80">
          <h2 className="text-4xl text-navy">Real Estate Excellence Built Around You.</h2>
          <p>Thornvell Assets Realty connects people and investors with carefully presented residential, commercial and land opportunities. We believe property decisions deserve clarity, honesty and patience.</p>
          <p>Our services span sales, rentals, property management, investment guidance, land acquisition and commercial real estate — each delivered with transparent communication and dedicated client support.</p>
          <p>Every transaction proceeds with appropriate verification and documentation, so you can move forward with confidence.</p>
          <Link to="/contact" className={btn({ variant: "navy" })}>Speak With an Advisor</Link>
        </div>
      </section>
    </>
  ),
});
