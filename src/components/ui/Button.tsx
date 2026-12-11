import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

const variants = {
  solid: "bg-ink text-paper hover:bg-teal",
  accent: "rounded-md bg-green text-ink hover:bg-teal hover:text-paper",
  line: "border border-ink text-ink hover:border-teal hover:text-teal",
  ghost: "border border-paper text-paper hover:border-green hover:text-green",
  paper: "bg-paper text-ink hover:bg-green",
} as const;

export function Button({
  href,
  children,
  variant = "solid",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  const classes = cn(
    "inline-flex h-11 items-center justify-center px-4 text-sm font-medium transition-colors",
    variants[variant],
    className,
  );
  const external = href.startsWith("http");

  if (external || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
