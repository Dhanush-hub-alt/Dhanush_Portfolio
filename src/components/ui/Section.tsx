import React from "react";
import { cn } from "@/lib/utils/cn";

export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}

export function Section({
  id,
  children,
  className,
  labelledBy,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative py-14 sm:py-22 scroll-mt-20", className)}
    >
      {children}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  headingId,
  action,
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  headingId?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-10 flex flex-col items-center border-b border-[var(--border)] pb-6 text-center",
        className
      )}
    >
      <div className="mx-auto max-w-2xl">
        <p className="font-mono-tech mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
          {eyebrow}
        </p>
        <h2
          id={headingId}
          className="font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl"
        >
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)] sm:text-base">
            {description}
          </p>
        )}
      </div>
      {action && <div className="mt-5 shrink-0">{action}</div>}
    </div>
  );
}
