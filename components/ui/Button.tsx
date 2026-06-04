import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-display font-bold tracking-tight transition-colors duration-200 focus-visible:outline-2";

const variants = {
  primary:
    "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)]",
  outline:
    "border-2 border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white dark:border-[var(--color-primary-light)] dark:text-[var(--color-primary-light)]",
  ghost: "text-[var(--color-fg)] hover:text-[var(--color-primary)]",
} as const;

const sizes = {
  md: "px-5 py-3 text-sm",
  lg: "px-7 py-4 text-base",
} as const;

type CommonProps = {
  children: ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
};

/** Semantic anchor/button. External links get rel=noopener + new tab. */
export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  href,
  external,
  ...rest
}: CommonProps &
  ({ href: string; external?: boolean } | { href?: undefined; external?: never }) &
  React.ButtonHTMLAttributes<HTMLButtonElement> &
  React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    const ext = external ?? /^https?:|^mailto:/.test(href);
    return (
      <Link
        href={href}
        className={classes}
        {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
