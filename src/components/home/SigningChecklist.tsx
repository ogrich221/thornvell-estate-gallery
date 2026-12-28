import { Check } from "lucide-react";
import { useState } from "react";
import type { Service } from "@/components/site/EnquiryForm";
import { btn } from "@/components/site/ui";
import { fill, useI18n } from "@/lib/i18n";
import { openPoints } from "@/lib/checklist";
import { cn } from "@/lib/utils";

const SERVICE_BY_TAB: Service[] = ["Property Sales", "Property Rentals", "Real Estate Investment"];

/** Visitors tick what they have settled; whatever is left becomes the start of their enquiry. */
export function SigningChecklist({ onAsk }: { onAsk: (draft: { message: string; service: Service }) => void }) {
  const { t } = useI18n();
  const h = t.home;
  const [tab, setTab] = useState(0);
  const [ticked, setTicked] = useState<string[]>([]);
  const items = h.checkItems[tab] ?? [];
  const isTicked = (i: number) => ticked.includes(`${tab}-${i}`);
  const settled = items.filter((_, i) => isTicked(i)).length;
  const toggle = (id: string) => setTicked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <section className="bg-secondary">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-24 lg:grid-cols-[5fr_7fr] lg:py-32">
        <div>
          <h2 className="text-4xl leading-tight text-balance text-ink md:text-5xl">{h.checkTitle}</h2>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">{h.checkText}</p>
        </div>
        <div className="bg-card">
          <div className="grid grid-cols-3 border-b border-border">
            {h.checkTabs.map((label, i) => (
              <button key={label} type="button" aria-pressed={i === tab} onClick={() => setTab(i)} className={cn("min-h-14 px-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink sm:text-base", i === tab ? "bg-ink text-background" : "text-ink hover:bg-muted")}>{label}</button>
            ))}
          </div>
          <ul className="px-6 sm:px-10">
            {items.map((item, i) => (
              <li key={item} className="border-b border-border">
                <label className="flex cursor-pointer items-center gap-5 py-5 font-display text-xl leading-snug text-ink md:text-2xl">
                  <input type="checkbox" checked={isTicked(i)} onChange={() => toggle(`${tab}-${i}`)} className="peer sr-only" />
                  <span className={cn("grid h-7 w-7 shrink-0 place-items-center border border-ink/50 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink", isTicked(i) && "border-ink bg-ink text-background")}>{isTicked(i) && <Check size={17} aria-hidden />}</span>
                  <span className={cn("transition-opacity", isTicked(i) && "opacity-60")}>{item}</span>
                </label>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center justify-between gap-5 p-6 sm:px-10 sm:py-8">
            <p className="text-ink" aria-live="polite">{fill(h.checkProgress, { n: settled, total: items.length })}</p>
            <button type="button" className={btn({ variant: "navy" })} onClick={() => onAsk({ message: openPoints(items, isTicked, h.checkMessage, h.checkDoneMessage), service: SERVICE_BY_TAB[tab] ?? "Property Sales" })}>
              {settled === items.length ? h.checkDone : h.checkAsk}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
