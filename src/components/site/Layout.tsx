import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { CONTACT } from "@/lib/data";
import { dirOf, useI18n } from "@/lib/i18n";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSelect } from "./LanguageSelect";
import { btn } from "./ui";

export function Logo({ light }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="Thornvell Assets Realty" dir="ltr">
      <img src="/favicon.svg" alt="" width={40} height={40} className={cn("hidden h-10 w-10 sm:block", light && "border border-gold/50")} />
      <span className="leading-none">
        <span className={cn("block font-display text-base tracking-[0.12em] sm:text-lg", light ? "text-ivory" : "text-navy")}>THORNVELL</span>
        <span className={cn("mt-1 block text-[9px] font-semibold tracking-[0.36em]", light ? "text-gold" : "text-navy/80")}>ASSETS REALTY</span>
      </span>
    </Link>
  );
}

const navLink = "whitespace-nowrap text-sm text-navy/85 underline-offset-8 transition-colors hover:text-navy hover:underline";
const active = { activeOptions: { exact: true, includeSearch: true }, activeProps: { className: "text-navy underline decoration-navy decoration-2" } };

export function Header() {
  const { t, lang } = useI18n();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const close = () => setOpen(false);
  const big = "border-b border-navy/20 py-3 font-display text-2xl text-navy";

  return (
    <header className="sticky top-0 z-50 border-b border-navy/15 bg-gold">
      <div dir="ltr" className="mx-auto grid h-18 max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 sm:gap-4 sm:px-6">
        <div className="flex items-center gap-7">
          <LanguageSelect />
          <nav dir={dirOf(lang)} className="hidden items-center gap-6 xl:flex" aria-label={t.nav.properties}>
            <Link to="/properties" search={{}} className={navLink} {...active}>{t.nav.properties}</Link>
            <Link to="/properties" search={{ mode: "buy" }} className={navLink} {...active}>{t.nav.buy}</Link>
            <Link to="/properties" search={{ mode: "rent" }} className={navLink} {...active}>{t.nav.rent}</Link>
            <Link to="/sell" className={navLink} {...active}>{t.nav.sell}</Link>
          </nav>
        </div>
        <Logo />
        <div className="flex items-center justify-end gap-1 xl:gap-5">
          <nav dir={dirOf(lang)} className="hidden items-center gap-6 xl:flex" aria-label="Thornvell">
            <Link to="/about" className={navLink} {...active}>{t.nav.about}</Link>
            <Link to="/insights" className={navLink} {...active}>{t.nav.insights}</Link>
          </nav>
          <ThemeToggle />
          <Link to="/contact" className={btn({ variant: "onGold", size: "sm", className: "whitespace-nowrap max-xl:hidden" })}>{t.nav.contact}</Link>
          <button className="grid h-11 w-10 place-items-center text-navy sm:w-11 xl:hidden" onClick={() => setOpen(!open)} aria-label={open ? t.nav.close : t.nav.open} aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="absolute inset-x-0 top-full flex max-h-[calc(100svh-4.5rem)] flex-col overflow-y-auto border-b border-navy/15 bg-gold px-6 pb-8 pt-2 shadow-elegant xl:hidden" aria-label="Thornvell">
          <Link to="/" onClick={close} className={big}>{t.nav.home}</Link>
          <Link to="/properties" search={{}} onClick={close} className={big}>{t.nav.properties}</Link>
          <Link to="/properties" search={{ mode: "buy" }} onClick={close} className={big}>{t.nav.buy}</Link>
          <Link to="/properties" search={{ mode: "rent" }} onClick={close} className={big}>{t.nav.rent}</Link>
          <Link to="/sell" onClick={close} className={big}>{t.nav.sell}</Link>
          <Link to="/about" onClick={close} className={big}>{t.nav.about}</Link>
          <Link to="/insights" onClick={close} className={big}>{t.nav.insights}</Link>
          <Link to="/contact" onClick={close} className={btn({ variant: "onGold", className: "mt-6" })}>{t.nav.contact}</Link>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const { t } = useI18n();
  const link = "text-ivory/75 hover:text-gold";
  return (
    <footer className="bg-navy-deep text-ivory">
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-12 px-6 py-16 lg:flex-row">
        <div>
          <Logo light />
          <p className="mt-6 font-display text-xl text-gold">{t.common.tagline}</p>
          <p className="mt-6 text-sm font-semibold text-ivory">{t.common.team}</p>
          <a href={`mailto:${CONTACT.email}`} className="mt-1 block break-all text-sm text-ivory/75 hover:text-gold">{CONTACT.email}</a>
        </div>
        <nav className="grid grid-cols-2 gap-x-14 gap-y-4 text-sm sm:grid-cols-3" aria-label="Footer">
          <Link to="/properties" search={{}} className={link}>{t.nav.properties}</Link>
          <Link to="/properties" search={{ mode: "buy" }} className={link}>{t.nav.buy}</Link>
          <Link to="/properties" search={{ mode: "rent" }} className={link}>{t.nav.rent}</Link>
          <Link to="/properties" search={{ type: "investment" }} className={link}>{t.home.investLabel}</Link>
          <Link to="/sell" className={link}>{t.nav.sell}</Link>
          <Link to="/about" className={link}>{t.nav.about}</Link>
          <Link to="/insights" className={link}>{t.nav.insights}</Link>
          <Link to="/contact" className={link}>{t.nav.contact}</Link>
        </nav>
      </div>
      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-2 px-6 py-6 text-xs text-ivory/65 md:flex-row">
          <p>© {new Date().getFullYear()} Thornvell Assets Realty. {t.common.rights}</p>
          <p>{t.common.demoNote}</p>
        </div>
      </div>
    </footer>
  );
}

export function PageHero({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <section className="bg-navy py-20 text-ivory md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <h1 className="fade-up max-w-3xl text-4xl leading-tight text-balance md:text-6xl">{title}</h1>
        {children && <p className="fade-up mt-6 max-w-2xl text-ivory/75">{children}</p>}
      </div>
    </section>
  );
}
