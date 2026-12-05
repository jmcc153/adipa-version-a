import { cn } from "@/app/lib/cn";
import type { ProductFormat } from "@/app/lib/types";

const styles: Record<ProductFormat, string> = {
  Cartaceo: "border border-amber-700/20 bg-amber-100 text-amber-900",
  Digitale: "border border-sky-700/20 bg-sky-100 text-sky-900",
  "Corso online": "border border-emerald-700/20 bg-emerald-100 text-emerald-900",
  "In presenza": "border border-violet-700/20 bg-violet-100 text-violet-900",
};

export function FormatBadge({ format, className }: { format: ProductFormat; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wide",
        styles[format],
        className,
      )}
    >
      {format}
    </span>
  );
}
