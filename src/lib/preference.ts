import { createIsomorphicFn } from "@tanstack/react-start";
import { getCookie } from "@tanstack/react-start/server";

// Choices made in this tab, kept in memory because embedded previews may refuse cookies.
const chosen = new Map<string, string>();

/** A visitor preference the server can read, so pages arrive already in the right language and theme. */
export const readPreference = createIsomorphicFn()
  .server((name: string): string | undefined => getCookie(name))
  .client((name: string): string | undefined => chosen.get(name) ?? document.documentElement.dataset[name === "thornvell-lang" ? "lang" : "theme"]);

export function savePreference(name: string, value: string) {
  chosen.set(name, value);
  const flags = window.location.protocol === "https:" ? "; samesite=none; secure; partitioned" : "; samesite=lax";
  document.cookie = `${name}=${value}; path=/; max-age=31536000${flags}`;
}
