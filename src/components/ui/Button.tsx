import Link from "next/link";
import React from "react";
import { cn } from "@/lib/utils/cn";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--primary)] text-[var(--primary-foreground)] border border-[var(--primary)] hover:bg-[var(--hover)] hover:border-[var(--hover)] shadow-[var(--shadow-sm)]",
  secondary:
    "bg-[var(--secondary)] text-[var(--primary-foreground)] border border-[var(--secondary)] hover:bg-[var(--primary)] hover:border-[var(--primary)]",
  outline:
    "bg-[var(--surface)] text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--primary)] hover:text-[var(--accent)]",
  ghost:
    "bg-transparent text-[var(--foreground)] border border-transparent hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-xs gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-12 px-6 text-sm gap-2.5",
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-md font-medium transition-all duration-150 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export interface ButtonLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
  download?: string | boolean;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  external = false,
  download,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-md font-medium transition-all duration-150",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  if (external || download || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        download={download === true ? "" : download || undefined}
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: "neutral" | "crimson" | "burgundy";
  className?: string;
}) {
  const tones = {
    neutral:
      "border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--muted-foreground)]",
    crimson: "border-[var(--primary)]/40 bg-[var(--accent-soft)] text-[var(--accent)]",
    burgundy: "border-[var(--secondary)] bg-[var(--secondary)] text-white",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded border px-2.5 py-0.5 font-mono-tech text-[11px] font-medium tracking-wide",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
