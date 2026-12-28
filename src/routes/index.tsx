import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { HomeSearch } from "@/components/home/HomeSearch";
import { ListingIndex } from "@/components/home/ListingIndex";
import { PathPanels } from "@/components/home/PathPanels";
import { SigningChecklist } from "@/components/home/SigningChecklist";
import { EnquiryForm, type Service } from "@/components/site/EnquiryForm";
import { ArticleCard, ContactDetails } from "@/components/site/Shared";
import { btn } from "@/components/site/ui";
import { ARTICLES, IMAGES } from "@/lib/data";
import { dirOf, useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: ({ match: { context: { t } } }) => ({
    meta: [
      { title: `Thornvell Assets Realty — ${t.home.title}` },
      { name: "description", content: t.home.lead },
      { property: "og:title", content: `Thornvell Assets Realty — ${t.home.title}` },
      { property: "og:description", content: t.home.lead },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const textLink = "font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4 hover:decoration-ink";

function Index() {
  const { t, lang } = useI18n();
  const h = t.home;
  const [draft, setDraft] = useState<{ message: string; service: Service | "" }>({ message: "", service: "" });
  const services = Object.entries(t.services).filter(([k]) => k !== "Sell / List a Property");
  const [lead, ...rest] = ARTICLES.slice(0, 3);

  return (
    <>
      {/* The sign sits on the right of the photograph, so the words stay on the left in every language. */}
      <section className="relative isolate flex overflow-hidden bg-navy-deep lg:min-h-[clamp(560px,76svh,820px)] lg:items-center" dir="ltr">
        <img src={IMAGES.headquarters} alt="Thornvell Assets Realty" fetchPriority="high" width={1920} height={1088} className="absolute inset-x-0 top-0 -z-20 h-[560px] w-full object-cover object-[93%_50%] lg:h-full lg:object-[50%_20%]" />
        <div className="bg-building-shade absolute inset-x-0 top-0 -z-10 h-[560px] lg:h-full" />
        <div className="mx-auto w-full max-w-[1440px] px-6 pb-12 pt-[270px] lg:py-16">
          <div dir={dirOf(lang)} className="fade-up max-w-xl lg:max-w-[33vw] 2xl:max-w-[500px]">
            <h1 className="text-[clamp(2.5rem,3.9vw,4rem)] leading-[1.08] text-balance text-ivory">{h.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ivory/85">{h.lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/properties" search={{}} className={btn()}>{t.common.viewAll}</Link>
              <Link to="/contact" className={btn({ variant: "ghostLight" })}>{t.common.advisor}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 pt-8 sm:px-6">
        <PathPanels />
        <HomeSearch />
      </section>

      <section className="mx-auto max-w-[1440px] px-6 py-24 lg:py-36">
        <p className="max-w-5xl font-display text-3xl leading-snug text-balance text-ink md:text-5xl md:leading-tight">{h.statement}</p>
        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-12">
          {h.principles.map(([title, text]) => (
            <div key={title} className="border-t-2 border-gold pt-5">
              <h3 className="text-2xl text-ink">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
        <Link to="/about" className={`${textLink} mt-12 inline-block`}>{h.aboutLink}</Link>
      </section>

      <ListingIndex />

      <section className="mx-auto grid max-w-[1440px] gap-14 px-6 py-24 lg:grid-cols-[7fr_5fr] lg:gap-20 lg:py-32">
        <div>
          <h2 className="text-4xl leading-tight text-ink md:text-5xl">{h.servicesTitle}</h2>
          <dl className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {services.map(([key, [title, text]]) => (
              <div key={key}>
                <dt className="font-display text-2xl leading-tight text-ink">{title}</dt>
                <dd className="mt-2 leading-relaxed text-muted-foreground">{text}</dd>
              </div>
            ))}
          </dl>
          <Link to="/contact" className={btn({ variant: "outline", className: "mt-12" })}>{h.servicesLink}</Link>
        </div>
        <img src={IMAGES.interior} alt="" loading="lazy" width={1200} height={800} className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto lg:min-h-[620px]" />
      </section>

      <SigningChecklist
        onAsk={(next) => {
          setDraft(next);
          document.getElementById("enquiry")?.scrollIntoView();
        }}
      />

      <section className="mx-auto max-w-[1440px] px-6 py-24 lg:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-4xl leading-tight text-ink md:text-5xl">{h.insightsTitle}</h2>
          <Link to="/insights" className={textLink}>{h.insightsLink}</Link>
        </div>
        <div className="mt-12 grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-16">
          {lead && <ArticleCard a={lead} size="lead" />}
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-1 lg:content-start lg:gap-10">
            {rest.map((a) => <ArticleCard key={a.slug} a={a} size="row" />)}
          </div>
        </div>
      </section>

      <section className="relative">
        <img src={IMAGES.cta} alt="" loading="lazy" width={1920} height={1088} className="h-[46svh] min-h-80 w-full object-cover" />
        <div className="absolute inset-0 bg-photo-shade" />
        <p className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-6 pb-10 font-display text-3xl text-ivory md:text-5xl">{t.common.tagline}</p>
      </section>

      <section id="enquiry" className="mx-auto grid max-w-[1440px] gap-14 px-6 py-24 lg:grid-cols-[5fr_7fr] lg:gap-20 lg:py-32">
        <div>
          <h2 className="text-4xl leading-tight text-balance text-ink md:text-5xl">{h.contactTitle}</h2>
          <ol className="mt-10 space-y-6">
            {h.steps.map(([title, text], i) => (
              <li key={title} className="grid grid-cols-[2rem_1fr] gap-x-3">
                <span className="font-display text-2xl leading-tight text-ink/60" aria-hidden>{i + 1}</span>
                <div>
                  <h3 className="text-xl text-ink">{title}</h3>
                  <p className="mt-1 text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10"><ContactDetails /></div>
        </div>
        <EnquiryForm key={`${lang}-${draft.message}`} defaultMessage={draft.message} defaultService={draft.service} />
      </section>
    </>
  );
}
