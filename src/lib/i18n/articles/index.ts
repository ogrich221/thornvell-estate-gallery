import type { Lang } from "../index";
import type { Dict } from "../en";

type Section = [heading: string, text: string];
export type ArticleBodies = Record<keyof Dict["articles"], [Section, Section, Section]>;

/** Full article texts, loaded only when someone opens an article. */
export const ARTICLE_BODIES: Record<Lang, () => Promise<ArticleBodies>> = {
  en: () => import("./en").then((m) => m.articles),
  es: () => import("./es").then((m) => m.articles),
  fr: () => import("./fr").then((m) => m.articles),
  de: () => import("./de").then((m) => m.articles),
  it: () => import("./it").then((m) => m.articles),
  pt: () => import("./pt").then((m) => m.articles),
  ru: () => import("./ru").then((m) => m.articles),
  ar: () => import("./ar").then((m) => m.articles),
  zh: () => import("./zh").then((m) => m.articles),
  hi: () => import("./hi").then((m) => m.articles),
};
