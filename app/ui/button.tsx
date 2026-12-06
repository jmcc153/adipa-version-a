type Variant = "primary" | "outline";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary/90 focus-visible:ring-primary focus-visible:ring-offset-secondary disabled:bg-primary/50",
  outline:
    "border border-ink/10 text-ink hover:bg-ink/5 focus-visible:ring-ink focus-visible:ring-offset-secondary disabled:border-ink/5 disabled:text-ink/50",
};

type Size = "sm" | "md";

const sizes: Record<Size, string> = {
  sm: "px-3 py-2",
  md: "px-4 py-2",
};

const base =
  "inline-flex cursor-pointer h-[34px] items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

function buttonClasses(
  variant: Variant = "primary",
  size: Size = "md",
  className = "",
): string {
  return [base, variants[variant], sizes[size], className]
    .filter(Boolean)
    .join(" ");
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button className={buttonClasses(variant, size, className)} {...props} />
  );
}
