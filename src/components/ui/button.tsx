import clsx from "clsx";
import Link from "next/link";

type Variant = "primary" | "outline";

export function buttonClass(variant: Variant = "primary", className?: string) {
  return clsx(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 font-mono text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60",
    variant === "primary" &&
      "bg-primary text-primary-foreground hover:bg-[color-mix(in_srgb,var(--primary)_88%,white)]",
    variant === "outline" && "border border-input hover:bg-accent hover:text-accent-foreground",
    className,
  );
}

export function ButtonLink({
  variant,
  className,
  ...props
}: React.ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link {...props} className={buttonClass(variant, className)} />;
}
