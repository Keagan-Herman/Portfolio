import { cn } from "@/lib/utils";

interface SectionLabelProps {
  numeral: string;
  children: string;
  tone?: "light" | "dark";
}

export function SectionLabel({ numeral, children, tone = "light" }: SectionLabelProps) {
  return (
    <div
      className={cn(
        "reveal flex items-baseline gap-[18px] font-label text-xs tracking-[0.3em]",
        tone === "light" ? "text-rust" : "text-gold",
      )}
    >
      <span className={cn("text-4xl tracking-normal", tone === "light" ? "text-ink" : "text-parchment")}>
        {numeral}
      </span>
      {children}
    </div>
  );
}
