import { Link } from "@tanstack/react-router";
import { ArrowRight, MessagesSquare } from "lucide-react";
import { ARTICLES, CONTACT } from "@/lib/data";
import { btn } from "./ui";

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
      <Link to="/insights" className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-navy hover:text-gold">Read Article <ArrowRight size={14} /></Link>
    </article>
  );
}
