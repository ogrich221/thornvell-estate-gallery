import { rootRouteId, useRouteContext, useRouter } from "@tanstack/react-router";
import { readPreference, savePreference } from "./preference";

export type Theme = "light" | "dark";

const COOKIE = "thornvell-theme";

export const loadTheme = (): Theme => (readPreference(COOKIE) === "dark" ? "dark" : "light");

export function useTheme(): Theme {
  return useRouteContext({ from: rootRouteId, select: (c): Theme => c.theme });
}

export function useSetTheme() {
  const router = useRouter();
  return async (theme: Theme) => {
    savePreference(COOKIE, theme);
    await router.invalidate();
  };
}
