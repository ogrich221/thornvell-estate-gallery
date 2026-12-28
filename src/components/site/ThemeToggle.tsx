import { Moon, Sun } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useSetTheme, useTheme } from "@/lib/theme";

export function ThemeToggle() {
  const { t } = useI18n();
  const theme = useTheme();
  const setTheme = useSetTheme();
  const next = theme === "dark" ? "light" : "dark";
  const label = next === "dark" ? t.nav.darkTheme : t.nav.lightTheme;
  return (
    <button type="button" aria-label={label} title={label} onClick={() => void setTheme(next)} className="grid h-11 w-10 place-items-center text-navy transition-colors hover:bg-gold-soft focus-visible:outline-2 focus-visible:outline-navy sm:w-11">
      {next === "dark" ? <Moon size={19} strokeWidth={1.7} aria-hidden /> : <Sun size={19} strokeWidth={1.7} aria-hidden />}
    </button>
  );
}
