"use client";

import { ArrowUpRight, Award, Code2, FolderGit2, GraduationCap, Layers } from "lucide-react";
import Link from "next/link";
import { AnimatedCounter, MotionReveal } from "@/components/animations/MotionPrimitives";
import { Badge } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { HIGHLIGHT_METRICS } from "@/config/portfolio";

export function HighlightsBento() {
  const iconMap: Record<string, typeof Award> = {
    "nptel-java": Award,
    "leetcode-solved": Code2,
    "internships-count": Layers,
    "projects-count": FolderGit2,
    "graduation-year": GraduationCap,
  };

  return (
    <section
      aria-label="Verified career highlights"
      className="border-b border-[var(--border)] py-12 sm:py-16"
    >
      <Container>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
            Verified Resume Highlights
          </p>
          <p className="font-mono-tech text-[11px] text-[var(--muted-foreground)]">
            Static milestones grounded directly in resume records
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-6">
          {HIGHLIGHT_METRICS.map((metric, index) => {
            const Icon = iconMap[metric.id] ?? Award;
            const isExternal = metric.href?.startsWith("http");

            const cardContent = (
              <div className="surface-card group relative flex h-full flex-col justify-between rounded-xl p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--primary)]/60">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <Badge tone="neutral">{metric.sourceNote}</Badge>
                </div>

                <div className="mt-5">
                  <p className="font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
                    {typeof metric.numericTarget === "number" ? (
                      <AnimatedCounter
                        target={metric.numericTarget}
                        suffix={metric.suffix ?? ""}
                        padZero={metric.value.startsWith("0")}
                      />
                    ) : (
                      metric.value
                    )}
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-semibold text-[var(--foreground)]">
                    {metric.label}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--muted-foreground)]">
                    {metric.detail}
                  </p>
                </div>

                {metric.href && (
                  <div className="mt-4 inline-flex items-center gap-1 font-mono-tech text-[11px] font-medium text-[var(--accent)]">
                    <span>{isExternal ? "Open Profile" : "Explore Details"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                )}
              </div>
            );

            return (
              <MotionReveal key={metric.id} delay={index * 0.04} className="md:col-span-3 lg:col-span-2">
                {metric.href ? (
                  isExternal ? (
                    <a
                      href={metric.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full"
                    >
                      {cardContent}
                    </a>
                  ) : (
                    <Link href={metric.href} className="block h-full">
                      {cardContent}
                    </Link>
                  )
                ) : (
                  cardContent
                )}
              </MotionReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
