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

export function buttonClasses(
  variant: Variant = "primary",
  size: Size = "md",
  className = "",
): string {
  return `inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`;
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  className?: string;
}

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const buttonVariants = variants;
  return (
    <button
      className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${buttonVariants[variant]} ${className}`}
      {...props}
    />
  );
}
