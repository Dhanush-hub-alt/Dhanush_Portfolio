import { ArrowRight, Calendar, GraduationCap, MapPin, User } from "lucide-react";
import { MotionReveal } from "@/components/animations/MotionPrimitives";
import { Badge, ButtonLink } from "@/components/ui/Button";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { PROFILE } from "@/config/portfolio";

export function AboutSection() {
  return (
    <Section id="about" labelledBy="about-heading">
      <Container>
        <SectionHeading
          eyebrow="02 / THE ENGINEER"
          title="The person behind the code."
          headingId="about-heading"
          description="Grounded in Computer Science fundamentals, structured problem solving, and practical full-stack & AI software development."
          action={
            <ButtonLink href="/about" variant="outline" size="sm">
              <span>Full Profile</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </ButtonLink>
          }
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Structured Biography Cards */}
          <div className="lg:col-span-7 space-y-4">
            {PROFILE.bioParagraphs.map((para, idx) => (
              <MotionReveal key={para.id} delay={idx * 0.05}>
                <article className="surface-card rounded-xl p-5 sm:p-6">
                  <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                    {para.label}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[var(--foreground)]">
                    {para.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)] sm:text-base">
                    {para.content}
                  </p>
                </article>
              </MotionReveal>
            ))}
          </div>

          {/* Compact Personal Information Panel */}
          <div className="lg:col-span-5 space-y-4">
            <MotionReveal delay={0.1}>
              <aside
                aria-label="Verified personal and academic details"
                className="surface-elevated rounded-xl p-6"
              >
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                  <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                    Developer Dossier
                  </span>
                  <Badge tone="crimson">{PROFILE.monogram}</Badge>
                </div>

                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <User className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <div>
                      <dt className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]">
                        Full Name
                      </dt>
                      <dd className="font-medium text-[var(--foreground)]">{PROFILE.fullName}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <GraduationCap
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]">
                        Degree & Institution
                      </dt>
                      <dd className="font-medium text-[var(--foreground)]">{PROFILE.degree}</dd>
                      <dd className="text-xs text-[var(--muted-foreground)]">
                        {PROFILE.institution}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]">
                        Expected Graduation
                      </dt>
                      <dd className="font-medium text-[var(--foreground)]">
                        {PROFILE.expectedGraduation}{" "}
                        <span className="text-xs text-[var(--muted-foreground)]">
                          ({PROFILE.educationDuration})
                        </span>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <div>
                      <dt className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]">
                        Education Location
                      </dt>
                      <dd className="font-medium text-[var(--foreground)]">{PROFILE.location}</dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-6 border-t border-[var(--border)] pt-5">
                  <p className="font-mono-tech mb-2.5 text-[11px] uppercase tracking-wider text-[var(--muted-foreground)]">
                    Career Focus Areas
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {PROFILE.careerInterests.map((interest) => (
                      <Badge key={interest} tone="neutral">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>
              </aside>
            </MotionReveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
