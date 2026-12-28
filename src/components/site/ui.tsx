import { cva, type VariantProps } from "class-variance-authority";
import { useI18n } from "@/lib/i18n";

export const btn = cva(
  "inline-flex items-center justify-center gap-2 text-center text-sm font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50",
  {
    variants: {
      variant: {
        gold: "bg-gold text-navy hover:bg-gold-soft shadow-elegant",
        navy: "bg-ink text-background hover:bg-ink/85",
        onGold: "bg-navy text-ivory hover:bg-navy-deep",
        ghostLight: "border border-ivory/40 text-ivory hover:bg-ivory hover:text-navy",
        outline: "border border-ink/25 text-ink hover:bg-ink hover:text-background",
        link: "text-ink hover:text-gold px-0 py-0",
      },
      size: { md: "px-7 py-4", sm: "px-5 py-3", none: "" },
    },
    defaultVariants: { variant: "gold", size: "md" },
  },
);
export type BtnProps = VariantProps<typeof btn>;

export function DemoBadge() {
  const { t } = useI18n();
  return <span className="bg-ivory px-3 py-1 text-xs font-semibold text-navy">{t.common.demo}</span>;
}
