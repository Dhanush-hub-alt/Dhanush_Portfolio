"use client";

import {
  Brain,
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  Users,
  Wrench,
} from "lucide-react";
import React, { useMemo, useState } from "react";
import { MotionReveal } from "@/components/animations/MotionPrimitives";
import { Badge } from "@/components/ui/Button";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { SKILL_CATEGORIES, SKILLS } from "@/data/skills";
import { cn } from "@/lib/utils/cn";
import type { SkillCategoryId } from "@/types/portfolio";

const CATEGORY_ICONS: Record<Exclude<SkillCategoryId, "all">, React.ComponentType<{ className?: string }>> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  database: Database,
  ai: Brain,
  core: Cpu,
  tools: Wrench,
  professional: Users,
};

export function SkillsShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategoryId>("all");

  const visibleSkills = useMemo(() => {
    if (selectedCategory === "all") return SKILLS;
    return SKILLS.filter((skill) => skill.category === selectedCategory);
  }, [selectedCategory]);

  const activeCategoryMeta = useMemo(
    () => SKILL_CATEGORIES.find((cat) => cat.id === selectedCategory),
    [selectedCategory]
  );

  return (
    <Section id="skills" labelledBy="skills-heading">
      <Container>
        <SectionHeading
          eyebrow="03 / TECHNICAL ARSENAL"
          title="My technical arsenal."
          headingId="skills-heading"
          description="Categorized programming languages, frameworks, AI capabilities, core computer science competencies, and development tools strictly grounded in my resume."
        />

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-6 flex flex-wrap justify-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
              selectedCategory === "all"
                ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:border-[var(--primary)] hover:text-[var(--foreground)]"
            )}
          >
            All Skills ({SKILLS.length})
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const count = SKILLS.filter((s) => s.category === category.id).length;
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  active
                    ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:border-[var(--primary)] hover:text-[var(--foreground)]"
                )}
              >
                {category.shortLabel} ({count})
              </button>
            );
          })}
        </div>

        {activeCategoryMeta && (
          <div className="mb-6 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--muted-foreground)]">
            <span className="font-semibold text-[var(--foreground)]">
              {activeCategoryMeta.label}:
            </span>{" "}
            {activeCategoryMeta.description}
          </div>
        )}

        {/* Skills Bento Grid */}
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleSkills.map((skill, idx) => {
            const Icon = CATEGORY_ICONS[skill.category];
            const categoryLabel =
              SKILL_CATEGORIES.find((c) => c.id === skill.category)?.shortLabel ?? skill.category;

            return (
              <MotionReveal key={skill.id} delay={Math.min(idx * 0.02, 0.2)}>
                <article
                  title={skill.summary}
                  className="surface-card group flex h-full flex-col justify-between rounded-xl p-4 transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--primary)]/60"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="flex flex-wrap justify-end gap-1">
                        <Badge tone="neutral">{categoryLabel}</Badge>
                        {skill.levelNote && <Badge tone="crimson">{skill.levelNote}</Badge>}
                      </div>
                    </div>

                    <h3 className="mt-3 font-display text-base font-semibold text-[var(--foreground)]">
                      {skill.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted-foreground)]">
                      {skill.summary}
                    </p>
                  </div>

                  {skill.relatedProjects && skill.relatedProjects.length > 0 && (
                    <div className="mt-3 border-t border-[var(--border)] pt-2.5">
                      <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent)]">
                        Applied in: {skill.relatedProjects.join(" • ")}
                      </p>
                    </div>
                  )}
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
