import { Check, ChevronDown, Globe } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { LANGS, useI18n, useSetLang } from "@/lib/i18n";

export function LanguageSelect() {
  const { lang, t } = useI18n();
  const setLang = useSetLang();
  const current = LANGS.find((l) => l.code === lang) ?? LANGS[0];
  return (
    <DropdownMenu modal={false} dir={current.dir}>
      <DropdownMenuTrigger aria-label={`${t.nav.language}: ${current.label}`} className="flex h-11 items-center gap-1.5 border border-navy/40 px-2 sm:gap-2 sm:px-3 text-sm font-semibold text-navy transition-colors hover:border-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy data-[state=open]:border-navy">
        <Globe size={17} strokeWidth={1.6} aria-hidden />
        <span className="hidden sm:inline">{current.label}</span>
        <span className="uppercase sm:hidden">{current.code}</span>
        <ChevronDown size={14} aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" sideOffset={8} className="grid w-72 grid-cols-2 gap-1 rounded-none border-ink/15 p-2 shadow-elegant">
        {LANGS.map((l) => (
          <DropdownMenuItem key={l.code} lang={l.code} onSelect={() => void setLang(l.code)} className="min-h-11 cursor-pointer justify-between rounded-none px-3 text-sm text-ink" aria-current={l.code === lang ? "true" : undefined}>
            {l.label}
            {l.code === lang && <Check size={15} aria-hidden />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
