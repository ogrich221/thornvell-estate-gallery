import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { cn } from "@/lib/utils";
import { btn } from "./ui";

const NAV = [
  { label: "Home", to: "/", search: undefined },
  { label: "Properties", to: "/properties", search: {} },
  { label: "Buy Property", to: "/properties", search: { mode: "buy" } },
  { label: "Rent Property", to: "/properties", search: { mode: "rent" } },
  { label: "Sell With Us", to: "/sell", search: undefined },
  { label: "About Us", to: "/about", search: undefined },
  { label: "Contact", to: "/contact", search: undefined },
] as const;

export function Logo({ light }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="Thornvell Assets Realty home">
      <span className="grid h-10 w-10 place-items-center border border-gold font-display text-lg text-gold">T</span>
      <span className="leading-none">
        <span className={cn("block font-display text-lg tracking-[0.12em]", light ? "text-ivory" : "text-navy")}>THORNVELL</span>
        <span className="block text-[9px] font-semibold tracking-[0.42em] text-gold">ASSETS REALTY</span>
      </span>
    </Link>
  );
}

export function Header() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const transparent = path === "/" && !scrolled && !open;
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-500", transparent ? "bg-transparent py-6" : "bg-navy/95 py-3 shadow-elegant backdrop-blur")}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <Logo light />
        <nav className="hidden items-center gap-7 xl:flex" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.label} to={n.to} search={n.search as never} className="text-[13px] text-ivory/80 transition-colors hover:text-gold" activeOptions={{ exact: true, includeSearch: true }} activeProps={{ className: "text-gold" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-5 xl:flex">
          <Link to="/contact" className="text-[13px] text-ivory/80 hover:text-gold">Client Login</Link>
          <Link to="/sell" className={btn({ size: "sm" })}>List Your Property</Link>
        </div>
        <button className="text-ivory xl:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <div className={cn("grid overflow-hidden transition-all duration-500 xl:hidden", open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
        <div className="min-h-0">
          <nav className="flex flex-col gap-1 px-6 pb-6 pt-4">
            {NAV.map((n) => (
              <Link key={n.label} to={n.to} search={n.search as never} className="border-b border-ivory/10 py-3 font-display text-xl text-ivory hover:text-gold">{n.label}</Link>
            ))}
            <Link to="/contact" className="py-3 text-ivory/80">Client Login</Link>
            <Link to="/sell" className={btn({ className: "mt-2" })}>List Your Property</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const col = (title: string, items: { l: string; to: string; search?: Record<string, string> }[]) => (
    <div>
      <h4 className="eyebrow">{title}</h4>
      <ul className="mt-5 space-y-3 text-sm">
        {items.map((i) => (
          <li key={i.l}><Link to={i.to as never} search={i.search as never} className="text-ivory/65 hover:text-gold">{i.l}</Link></li>
        ))}
      </ul>
    </div>
  );
  return (
    <footer className="bg-navy-deep text-ivory">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo light />
          <p className="mt-6 font-display text-xl italic text-gold">Building Value. Creating Legacies.</p>
          <div className="mt-8 flex gap-3">
            {[Facebook, Instagram, Linkedin, Youtube].map((I, i) => (
              <a key={i} href="#" aria-label={["Facebook", "Instagram", "LinkedIn", "YouTube"][i]} className="grid h-10 w-10 place-items-center border border-ivory/20 text-ivory/70 transition hover:border-gold hover:text-gold"><I size={16} /></a>
            ))}
          </div>
        </div>
        {col("Company", [{ l: "About Us", to: "/about" }, { l: "Our Services", to: "/about" }, { l: "Our Properties", to: "/properties" }, { l: "Contact Us", to: "/contact" }])}
        {col("Explore", [{ l: "Buy Property", to: "/properties", search: { mode: "buy" } }, { l: "Rent Property", to: "/properties", search: { mode: "rent" } }, { l: "Sell Property", to: "/sell" }, { l: "Property Investment", to: "/properties", search: { type: "Investment Properties" } }])}
        {col("Resources", [{ l: "Property Insights", to: "/insights" }, { l: "Frequently Asked Questions", to: "/about" }, { l: "Privacy Policy", to: "/about" }, { l: "Terms and Conditions", to: "/about" }])}
      </div>
      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-6 py-6 text-xs text-ivory/50 md:flex-row">
          <p>© {new Date().getFullYear()} Thornvell Assets Realty. All rights reserved.</p>
          <p>Listings and testimonials shown are for demonstration purposes.</p>
        </div>
      </div>
    </footer>
  );
}

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="bg-navy pb-20 pt-40 text-ivory">
      <div className="mx-auto max-w-7xl px-6">
        <p className="eyebrow fade-up">{eyebrow}</p>
        <h1 className="fade-up mt-4 max-w-3xl text-4xl leading-tight md:text-6xl">{title}</h1>
        {children && <p className="fade-up mt-6 max-w-2xl text-ivory/70">{children}</p>}
      </div>
    </section>
  );
}
