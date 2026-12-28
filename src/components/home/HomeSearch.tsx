import { useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState, type ReactNode } from "react";
import { btn } from "@/components/site/ui";
import { LocationOptions, TypeOptions } from "@/components/site/FilterOptions";
import { fill, useI18n } from "@/lib/i18n";

export function HomeSearch() {
  const { t } = useI18n();
  const s = t.search;
  const nav = useNavigate();
  const [f, setF] = useState({ location: "", type: "", mode: "", price: "" });
  const fields: { key: keyof typeof f; label: string; options: ReactNode }[] = [
    { key: "mode", label: s.mode, options: <><option value="">{s.mode}</option><option value="buy">{t.nav.buy}</option><option value="rent">{t.nav.rent}</option></> },
    { key: "type", label: s.type, options: <TypeOptions /> },
    { key: "location", label: s.location, options: <LocationOptions /> },
    { key: "price", label: s.price, options: <><option value="">{s.anyPrice}</option><option value="0-500000">{fill(s.upTo, { price: "$500k" })}</option><option value="500000-2000000">$500k – $2M</option><option value="2000000-">$2M+</option></> },
  ];
  return (
    <form
      aria-label={s.label}
      onSubmit={(e) => {
        e.preventDefault();
        void nav({ to: "/properties", search: Object.fromEntries(Object.entries(f).filter(([, v]) => v)) });
      }}
      className="grid gap-x-8 gap-y-4 border-b border-ink/20 py-6 sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto] lg:items-end"
    >
      {fields.map(({ key, label, options }) => (
        <label key={key} className="block min-w-0">
          <span className="text-sm text-muted-foreground">{label}</span>
          <select className="mt-1 h-11 w-full bg-transparent font-display text-lg text-ink outline-hidden focus-visible:ring-2 focus-visible:ring-ring" value={f[key]} onChange={(e) => setF({ ...f, [key]: e.target.value })}>
            {options}
          </select>
        </label>
      ))}
      <button type="submit" className={btn({ variant: "gold", className: "shadow-none sm:col-span-2 lg:col-span-1" })}><Search size={16} aria-hidden /> {s.submit}</button>
    </form>
  );
}
