import { GraduationCap, MapPin } from "lucide-react";
import { MotionReveal } from "@/components/animations/MotionPrimitives";
import { Badge } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Section";
import { EDUCATION } from "@/data/education";

export function EducationSection({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <Section
      id="education"
      labelledBy={showHeading ? "education-heading" : undefined}
      className={showHeading ? undefined : "pt-3 pb-14 sm:pt-4 sm:pb-18"}
    >
      <Container>
        {showHeading && (
          <div className="mb-10 pb-2 text-center">
            <h2
              id="education-heading"
              className="font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl"
            >
              Education
            </h2>
          </div>
        )}

        <div className="grid gap-5 md:grid-cols-2">
          {EDUCATION.map((edu, idx) => (
            <MotionReveal key={edu.id} delay={idx * 0.05}>
              <article className="surface-card flex h-full flex-col justify-between rounded-xl p-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge tone={idx === 0 ? "crimson" : "neutral"}>{edu.level}</Badge>
                    <span className="font-mono-tech text-xs text-[var(--muted-foreground)]">
                      {edu.duration}
                    </span>
                  </div>
                  <div className="mt-4 flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[var(--foreground)]">
                        {edu.qualification}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[var(--accent)]">
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 space-y-2 border-t border-[var(--border)] pt-4">
                  <p className="inline-flex items-center gap-1.5 text-xs text-[var(--muted-foreground)]">
                    <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span>{edu.location}</span>
                  </p>
                  {edu.note && (
                    <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                      {edu.note}
                    </p>
                  )}
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
