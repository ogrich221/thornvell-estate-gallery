import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const btn = cva(
  "inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50",
  {
    variants: {
      variant: {
        gold: "bg-gold text-navy hover:bg-gold-soft shadow-elegant",
        navy: "bg-navy text-ivory hover:bg-navy-deep",
        ghostLight: "border border-ivory/40 text-ivory hover:bg-ivory hover:text-navy",
        outline: "border border-navy/25 text-navy hover:bg-navy hover:text-ivory",
        link: "text-navy hover:text-gold px-0 py-0",
      },
      size: { md: "px-7 py-4", sm: "px-5 py-3", none: "" },
    },
    defaultVariants: { variant: "gold", size: "md" },
  },
);
export type BtnProps = VariantProps<typeof btn>;

export function SectionHead({ eyebrow, title, children, center, light }: { eyebrow: string; title: string; children?: ReactNode; center?: boolean; light?: boolean }) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className={cn("mt-4 text-3xl leading-tight md:text-5xl", light ? "text-ivory" : "text-navy")}>{title}</h2>
      {children && <p className={cn("mt-5 leading-relaxed", light ? "text-ivory/70" : "text-muted-foreground")}>{children}</p>}
    </div>
  );
}

export const DemoBadge = ({ label = "Demonstration listing" }: { label?: string }) => (
  <span className="bg-ivory/90 px-2 py-1 text-[10px] font-semibold uppercase tracking-widest text-slate">{label}</span>
);
