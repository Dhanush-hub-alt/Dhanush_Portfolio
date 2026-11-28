import { ArrowRight, BookOpen, Briefcase } from "lucide-react";
import { MotionReveal } from "@/components/animations/MotionPrimitives";
import { Badge, ButtonLink } from "@/components/ui/Button";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { ENGINEERING_JOURNEY, INTERNSHIPS, TRAININGS } from "@/data/experience";

export function ExperienceSection({ showFullJourney = false }: { showFullJourney?: boolean }) {
  return (
    <Section
      id="experience"
      labelledBy="experience-heading"
      className="border-y border-[var(--border)]"
    >
      <Container>
        <SectionHeading
          eyebrow="05 / INTERNSHIPS & TRAINING"
          title="Learning through experience."
          headingId="experience-heading"
          description="Industry internships are kept distinct from technical training attendance, strictly grounded in my resume."
          action={
            !showFullJourney && (
              <ButtonLink href="/experience" variant="outline" size="sm">
                <span>Full Experience & Journey</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </ButtonLink>
            )
          }
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Internships */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-[var(--foreground)]">
                Internships
              </h3>
            </div>
            <p className="text-xs text-[var(--muted-foreground)]">
              Roles and organizations documented in the resume. Dates and detailed task logs are
              omitted where not specified in the original source.
            </p>

            <div className="space-y-4">
              {INTERNSHIPS.map((intern, idx) => (
                <MotionReveal key={intern.id} delay={idx * 0.05}>
                  <article className="surface-elevated rounded-xl p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge tone="crimson">{intern.type}</Badge>
                      <span className="font-mono-tech text-[11px] text-[var(--muted-foreground)]">
                        {intern.focusTag}
                      </span>
                    </div>
                    <h4 className="mt-3 font-display text-lg font-semibold text-[var(--foreground)]">
                      {intern.role}
                    </h4>
                    <p className="mt-0.5 text-sm font-medium text-[var(--accent)]">
                      {intern.organization}
                    </p>
                    <p className="mt-2 text-sm text-[var(--muted-foreground)]">{intern.summary}</p>
                  </article>
                </MotionReveal>
              ))}
            </div>
          </div>

          {/* Training Programs */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-[var(--foreground)]">
                Technical Training Programs
              </h3>
            </div>
            <p className="text-xs text-[var(--muted-foreground)]">
              Structured technical training attendance listed separately from formal internships or
              employment.
            </p>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
              {TRAININGS.map((training, idx) => (
                <MotionReveal key={training.id} delay={idx * 0.04}>
                  <article className="surface-card rounded-xl p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge tone="neutral">{training.domain}</Badge>
                      <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--muted-foreground)]">
                        Training
                      </span>
                    </div>
                    <h4 className="mt-2 font-display text-base font-semibold text-[var(--foreground)]">
                      {training.program}
                    </h4>
                    <p className="mt-0.5 text-xs font-medium text-[var(--muted-foreground)]">
                      {training.institution}
                    </p>
                  </article>
                </MotionReveal>
              ))}
            </div>
          </div>
        </div>

        {/* Engineering Journey Timeline */}
        {showFullJourney && (
          <div className="mt-14">
            <div className="mb-8 text-center">
              <p className="font-mono-tech mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                Chronological & Thematic Map
              </p>
              <h3 className="font-display text-2xl font-bold text-[var(--foreground)]">
                Engineering Journey
              </h3>
            </div>
            <ol className="relative mx-auto max-w-3xl space-y-4 border-l border-[var(--border)] pl-6">
              {ENGINEERING_JOURNEY.map((item) => (
                <li key={item.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full border border-[var(--background)] bg-[var(--primary)]"
                  />
                  <div className="surface-card rounded-xl p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge tone="neutral">{item.kind}</Badge>
                      {item.date && (
                        <span className="font-mono-tech text-xs text-[var(--accent)]">
                          {item.date}
                        </span>
                      )}
                    </div>
                    <h4 className="mt-2 font-display text-base font-semibold text-[var(--foreground)]">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-xs font-medium text-[var(--muted-foreground)]">
                      {item.organization}
                    </p>
                    <p className="mt-2 text-sm text-[var(--muted-foreground)]">{item.summary}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}
      </Container>
    </Section>
  );
}
