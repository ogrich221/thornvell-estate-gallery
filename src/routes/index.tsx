import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Building2, ChevronLeft, ChevronRight, Compass, Eye, Handshake, Headphones, Home, KeyRound, LineChart, LandPlot, MessagesSquare, Search, ShieldCheck, Sprout, Users, Wrench } from "lucide-react";
import { ARTICLES, CATEGORIES, IMAGES, LOCATIONS, PROPERTIES } from "@/lib/data";
import { btn, SectionHead } from "@/components/site/ui";
import { PropertyCard } from "@/components/site/PropertyCard";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { CONTACT } from "@/lib/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Thornvell Assets Realty — Discover Properties. Build Your Future." },
      { name: "description", content: "Exceptional residential, commercial and investment real estate opportunities with professional, transparent guidance." },
      { property: "og:title", content: "Thornvell Assets Realty — Discover Properties. Build Your Future." },
      { property: "og:description", content: "Exceptional residential, commercial and investment real estate opportunities." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SERVICES = [
  { icon: Home, t: "Property Sales", d: "Helping buyers discover suitable residential and commercial properties." },
  { icon: KeyRound, t: "Property Rentals", d: "Connecting tenants with quality rental opportunities." },
  { icon: Wrench, t: "Property Management", d: "Professional property oversight, maintenance coordination and tenant management." },
  { icon: LineChart, t: "Real Estate Investment", d: "Helping investors explore property opportunities with informed guidance." },
  { icon: LandPlot, t: "Land Acquisition", d: "Supporting clients in identifying and acquiring suitable land." },
  { icon: Building2, t: "Commercial Real Estate", d: "Providing property solutions for businesses, organisations and commercial investors." },
];
const REASONS = [
  { icon: Users, t: "Client-First Approach", d: "Your goals shape every recommendation we make." },
  { icon: Compass, t: "Professional Guidance", d: "Clear, considered advice at each stage of your journey." },
  { icon: ShieldCheck, t: "Transparent Transactions", d: "Open communication and appropriate verification throughout." },
  { icon: Eye, t: "Carefully Presented Listings", d: "Accurate details and honest presentation of every property." },
  { icon: Headphones, t: "Responsive Customer Support", d: "A dedicated team that answers promptly and follows through." },
  { icon: Sprout, t: "Long-Term Value Perspective", d: "Decisions built to serve you well for years ahead." },
];
const STEPS = [
  { t: "Discover", d: "Tell us what property you are looking for." },
  { t: "Explore", d: "Browse suitable property opportunities." },
  { t: "Connect", d: "Speak with our real estate professionals." },
  { t: "Move Forward", d: "Proceed with appropriate verification, documentation and transaction arrangements." },
];
const TESTIMONIALS = [
  { name: "Sample Client A", service: "Property Sales", q: "The team explained every step clearly and helped us find a home that genuinely suited our family." },
  { name: "Sample Client B", service: "Real Estate Investment", q: "Thoughtful, honest guidance. I always felt informed rather than pressured." },
  { name: "Sample Client C", service: "Property Rentals", q: "Responsive and professional from the first viewing to signing the lease." },
];

function HeroSearch() {
  const nav = useNavigate();
  const [f, setF] = useState({ location: "", type: "", mode: "", price: "" });
  const sel = "w-full bg-transparent py-2 text-sm text-navy outline-none";
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        nav({ to: "/properties", search: Object.fromEntries(Object.entries(f).filter(([, v]) => v)) as never });
      }}
      className="fade-up grid gap-px bg-border shadow-elegant md:grid-cols-[1fr_1fr_0.8fr_1fr_auto]"
      style={{ animationDelay: "0.3s" }}
      aria-label="Property search"
    >
      {[
        ["Location", "location", [["", "Any location"], ...LOCATIONS.map((l) => [l, l])]],
        ["Property Type", "type", [["", "All types"], ...CATEGORIES.map((c) => [c, c])]],
        ["Buy or Rent", "mode", [["", "Buy or rent"], ["buy", "Buy"], ["rent", "Rent"]]],
        ["Price Range", "price", [["", "Any price"], ["0-500000", "Up to $500k"], ["500000-2000000", "$500k – $2M"], ["2000000-", "$2M+"]]],
      ].map(([label, key, opts]) => (
        <label key={key as string} className="bg-card px-5 py-3">
          <span className="eyebrow text-[10px]">{label as string}</span>
          <select className={sel} value={f[key as keyof typeof f]} onChange={(e) => setF({ ...f, [key as string]: e.target.value })}>
            {(opts as string[][]).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
      ))}
      <button type="submit" className={btn({ className: "h-full" })}><Search size={16} /> Search Properties</button>
    </form>
  );
}

function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(t);
  }, []);
  const t = TESTIMONIALS[i];
  return (
    <section className="bg-navy py-28 text-ivory">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <SectionHead eyebrow="Client Testimonials" title="Relationships Built on Trust." center light />
        <div key={i} className="fade-up mt-14">
          <p className="font-display text-2xl italic leading-relaxed md:text-3xl">“{t.q}”</p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-full border border-gold font-display text-gold">{t.name.slice(-1)}</span>
            <div className="text-left">
              <p className="font-semibold">{t.name}</p>
              <p className="text-sm text-ivory/60">{t.service}</p>
            </div>
          </div>
          <p className="mt-6 text-[11px] uppercase tracking-widest text-ivory/40">Sample content for demonstration purposes</p>
        </div>
        <div className="mt-10 flex justify-center gap-3">
          <button aria-label="Previous testimonial" onClick={() => setI((i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)} className="grid h-11 w-11 place-items-center border border-ivory/20 hover:border-gold hover:text-gold"><ChevronLeft size={18} /></button>
          <button aria-label="Next testimonial" onClick={() => setI((i + 1) % TESTIMONIALS.length)} className="grid h-11 w-11 place-items-center border border-ivory/20 hover:border-gold hover:text-gold"><ChevronRight size={18} /></button>
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] items-end">
        <img src={IMAGES.hero} alt="Modern luxury villa with infinity pool at dusk" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
        <div className="bg-hero-overlay absolute inset-0" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 pt-40">
          <p className="eyebrow fade-up">Thornvell Assets Realty</p>
          <h1 className="fade-up mt-5 max-w-4xl text-5xl leading-[1.05] text-ivory md:text-7xl" style={{ animationDelay: "0.1s" }}>
            Discover Properties. <em className="text-gold">Build Your Future.</em>
          </h1>
          <p className="fade-up mt-6 max-w-2xl text-lg leading-relaxed text-ivory/80" style={{ animationDelay: "0.2s" }}>
            At Thornvell Assets Realty, we connect people and investors with exceptional real estate opportunities. From distinguished residential properties to premium commercial developments, we help turn property ambitions into lasting value.
          </p>
          <div className="fade-up mt-9 flex flex-wrap gap-4" style={{ animationDelay: "0.25s" }}>
            <Link to="/properties" className={btn()}>Explore Properties</Link>
            <Link to="/contact" className={btn({ variant: "ghostLight" })}>Speak With an Advisor</Link>
          </div>
          <div className="mt-14"><HeroSearch /></div>
        </div>
      </section>

      {/* Intro */}
      <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-28 lg:grid-cols-2">
        <div className="relative">
          <img src={IMAGES.intro} alt="Architectural stone facade with gold detailing" loading="lazy" width={896} height={1152} className="aspect-[4/5] w-full object-cover" />
          <div className="absolute -bottom-6 -right-6 hidden h-40 w-40 border border-gold lg:block" />
        </div>
        <div>
          <SectionHead eyebrow="Who We Are" title="Real Estate Excellence Built Around You.">
            Thornvell Assets Realty is a customer-focused real estate company committed to helping individuals, families and investors make informed property decisions — with clarity, care and a long-term view.
          </SectionHead>
          <ul className="mt-8 space-y-4">
            {["Professional property guidance", "Carefully presented property opportunities", "Transparent communication", "Dedicated client support", "Long-term investment perspective"].map((x) => (
              <li key={x} className="flex items-center gap-4 border-b border-border pb-4 text-navy"><span className="h-px w-8 bg-gold" />{x}</li>
            ))}
          </ul>
          <Link to="/about" className={btn({ variant: "navy", className: "mt-10" })}>Discover Our Company <ArrowRight size={14} /></Link>
        </div>
      </section>

      {/* Featured */}
      <section className="bg-secondary py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="Featured Properties" title="Explore Exceptional Properties.">
              Demonstration listings are shown below until verified properties are published.
            </SectionHead>
            <Link to="/properties" className={btn({ variant: "outline" })}>View All Properties</Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <Link key={c} to="/properties" search={{ type: c }} className="border border-navy/15 px-4 py-2 text-xs text-navy transition hover:border-gold hover:bg-gold">{c}</Link>
            ))}
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {PROPERTIES.slice(0, 6).map((p) => <PropertyCard key={p.id} p={p} />)}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <SectionHead eyebrow="Our Services" title="Comprehensive Real Estate Solutions." center />
        <div className="mt-16 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <div key={s.t} className="group bg-background p-10 transition-colors duration-500 hover:bg-navy">
              <s.icon className="text-gold" size={30} strokeWidth={1.3} />
              <h3 className="mt-6 text-2xl text-navy group-hover:text-ivory">{s.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground group-hover:text-ivory/70">{s.d}</p>
              <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">Learn More <ArrowRight size={14} /></Link>
            </div>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className="bg-navy py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHead eyebrow="Why Choose Thornvell" title="Your Property Journey Deserves Excellence." light />
          <div className="mt-16 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
            {REASONS.map((r, i) => (
              <div key={r.t} className="fade-up flex gap-5" style={{ animationDelay: `${i * 0.08}s` }}>
                <span className="grid h-14 w-14 shrink-0 place-items-center border border-gold/40 text-gold"><r.icon size={22} strokeWidth={1.4} /></span>
                <div>
                  <h3 className="text-xl text-ivory">{r.t}</h3>
                  <p className="mt-2 text-sm text-ivory/60">{r.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <SectionHead eyebrow="Our Process" title="Making Property Decisions Simpler." center />
        <ol className="relative mt-16 grid gap-10 border-l border-gold/40 pl-8 md:grid-cols-4 md:border-l-0 md:border-t md:pl-0 md:pt-10">
          {STEPS.map((s, i) => (
            <li key={s.t} className="relative">
              <span className="absolute -left-[41px] top-0 grid h-5 w-5 place-items-center rounded-full border border-gold bg-background md:-top-[51px] md:left-0"><span className="h-2 w-2 rounded-full bg-gold" /></span>
              <p className="font-display text-5xl text-gold/60">0{i + 1}</p>
              <h3 className="mt-3 text-2xl text-navy">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Insights */}
      <section className="bg-secondary py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="Insights" title="Insights That Move You Forward." />
            <Link to="/insights" className={btn({ variant: "outline" })}>View All Insights</Link>
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {ARTICLES.slice(0, 3).map((a) => <ArticleCard key={a.slug} a={a} />)}
          </div>
        </div>
      </section>

      <Testimonials />

      {/* CTA */}
      <section className="relative py-36 text-center">
        <img src={IMAGES.cta} alt="" loading="lazy" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-navy-deep/75" />
        <div className="relative mx-auto max-w-3xl px-6">
          <h2 className="text-4xl leading-tight text-ivory md:text-6xl">Your Next Property Opportunity Starts Here.</h2>
          <p className="mt-6 text-ivory/75">Whether you’re searching for your next home, exploring an investment or seeking professional property guidance, Thornvell Assets Realty is ready to help you take the next step.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/properties" className={btn()}>Find Your Property</Link>
            <Link to="/contact" className={btn({ variant: "ghostLight" })}>Contact Our Team</Link>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-28 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <SectionHead eyebrow="Contact" title="Let’s Talk About Your Property Goals." />
          <ContactDetails />
        </div>
        <EnquiryForm />
      </section>
    </>
  );
}

export function ContactDetails() {
  return (
    <dl className="mt-10 space-y-6 text-sm">
      <div><dt className="eyebrow">Email</dt><dd className="mt-1 text-navy"><a href={`mailto:${CONTACT.email}`} className="hover:text-gold">{CONTACT.email}</a></dd></div>
      <div><dt className="eyebrow">Telephone</dt><dd className="mt-1 text-navy"><a href={`tel:${CONTACT.phone}`} className="hover:text-gold">{CONTACT.phone}</a></dd></div>
      <div><dt className="eyebrow">Office</dt><dd className="mt-1 text-navy">{CONTACT.address}</dd></div>
      <a href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent("Hello Thornvell Assets Realty, I'd like to enquire about a property.")}`} target="_blank" rel="noreferrer" className={btn({ variant: "navy", size: "sm" })}><MessagesSquare size={14} /> Chat on WhatsApp</a>
    </dl>
  );
}

export function ArticleCard({ a }: { a: (typeof ARTICLES)[number] }) {
  return (
    <article className="group">
      <div className="aspect-[4/3] overflow-hidden"><img src={a.image} alt="" loading="lazy" width={1200} height={800} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
      <p className="eyebrow mt-6">{a.category} · <span className="text-slate">{a.date}</span></p>
      <h3 className="mt-3 text-2xl leading-snug text-navy">{a.title}</h3>
      <p className="mt-3 text-sm text-muted-foreground">{a.intro}</p>
      <Link to="/insights" className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-navy hover:text-gold"><Handshake className="hidden" />Read Article <ArrowRight size={14} /></Link>
    </article>
  );
}
