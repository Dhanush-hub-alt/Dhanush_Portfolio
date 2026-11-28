import { AlertTriangle, Inbox } from "lucide-react";
import React from "react";
import { cn } from "@/lib/utils/cn";

export function LoadingSkeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("animate-pulse rounded-md bg-[var(--muted)]/80", className)}
    />
  );
}

export function EmptyState({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "surface-card flex flex-col items-center justify-center rounded-lg p-8 text-center",
        className
      )}
    >
      <Inbox className="mb-3 h-8 w-8 text-[var(--muted-foreground)]" aria-hidden="true" />
      <h3 className="font-display text-lg font-semibold text-[var(--foreground)]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-[var(--muted-foreground)]">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function ErrorState({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      role="status"
      className={cn(
        "rounded-lg border border-[var(--primary)]/40 bg-[var(--accent-soft)] p-6 text-left",
        className
      )}
    >
      <div className="flex items-start gap-3">
        <AlertTriangle
          className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]"
          aria-hidden="true"
        />
        <div>
          <h3 className="font-display text-base font-semibold text-[var(--foreground)]">
            {title}
          </h3>
          <p className="mt-1 text-sm text-[var(--muted-foreground)]">{description}</p>
          {action && <div className="mt-3">{action}</div>}
        </div>
      </div>
    </div>
  );
}
