import { rootRouteId, useRouteContext, useRouter } from "@tanstack/react-router";
import { readPreference, savePreference } from "../preference";
import type { Dict } from "./en";

export const LANGS = [
  { code: "en", label: "English", dir: "ltr" },
  { code: "es", label: "Español", dir: "ltr" },
  { code: "fr", label: "Français", dir: "ltr" },
  { code: "de", label: "Deutsch", dir: "ltr" },
  { code: "it", label: "Italiano", dir: "ltr" },
  { code: "pt", label: "Português", dir: "ltr" },
  { code: "ru", label: "Русский", dir: "ltr" },
  { code: "ar", label: "العربية", dir: "rtl" },
  { code: "zh", label: "简体中文", dir: "ltr" },
  { code: "hi", label: "हिन्दी", dir: "ltr" },
] as const;

export type Lang = (typeof LANGS)[number]["code"];
export type I18n = { lang: Lang; t: Dict };

const COOKIE = "thornvell-lang";

export const DICTS: Record<Lang, () => Promise<Dict>> = {
  en: () => import("./en").then((m) => m.en),
  es: () => import("./es").then((m) => m.es),
  fr: () => import("./fr").then((m) => m.fr),
  de: () => import("./de").then((m) => m.de),
  it: () => import("./it").then((m) => m.it),
  pt: () => import("./pt").then((m) => m.pt),
  ru: () => import("./ru").then((m) => m.ru),
  ar: () => import("./ar").then((m) => m.ar),
  zh: () => import("./zh").then((m) => m.zh),
  hi: () => import("./hi").then((m) => m.hi),
};

export function toLang(value: string | undefined): Lang {
  return LANGS.find((l) => l.code === value)?.code ?? "en";
}

export const dirOf = (lang: Lang) => LANGS.find((l) => l.code === lang)?.dir ?? "ltr";

export async function loadI18n(): Promise<I18n> {
  const lang = toLang(readPreference(COOKIE));
  return { lang, t: await DICTS[lang]() };
}

export function useI18n(): I18n {
  return useRouteContext({ from: rootRouteId, select: (c): I18n => ({ lang: c.lang, t: c.t }) });
}

export function useSetLang() {
  const router = useRouter();
  return async (lang: Lang) => {
    savePreference(COOKIE, lang);
    await router.invalidate();
  };
}

/** Fills {name} placeholders. */
export function fill(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (m, k: string) => String(values[k] ?? m));
}

export const num = (n: number) => n.toLocaleString("en-US");

export function formatDate(iso: string, lang: Lang) {
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-u-nu-latn" : lang, { dateStyle: "medium", timeZone: "UTC" }).format(new Date(iso));
}
