import { ArrowRight, Award, ExternalLink } from "lucide-react";
import { MotionReveal } from "@/components/animations/MotionPrimitives";
import { Badge, ButtonLink } from "@/components/ui/Button";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { ACHIEVEMENTS } from "@/data/achievements";

export function AchievementsAndCerts({ compact = false }: { compact?: boolean }) {
  return (
    <Section id="milestones" labelledBy="milestones-heading">
      <Container>
        <SectionHeading
          eyebrow="07 / MILESTONES"
          title="Milestones that matter."
          headingId="milestones-heading"
          description="Academic honours, competitive problem-solving consistency, and project presentation recognitions."
          action={
            compact && (
              <ButtonLink href="/achievements" variant="outline" size="sm">
                <span>All Achievements</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </ButtonLink>
            )
          }
        />

        <div className="grid gap-4 md:grid-cols-2">
          {ACHIEVEMENTS.map((ach, idx) => (
            <MotionReveal key={ach.id} delay={idx * 0.05}>
              <article className="surface-card flex h-full flex-col justify-between rounded-xl p-6 transition-all duration-200 hover:border-[var(--primary)]/60">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge tone="crimson">{ach.badge}</Badge>
                    <span className="font-mono-tech text-xs text-[var(--muted-foreground)]">
                      {ach.issuer}
                    </span>
                  </div>

                  <div className="mt-4 flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[var(--foreground)]">
                        {ach.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted-foreground)]">
                        {ach.summary}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-1.5 border-t border-[var(--border)] pt-4 text-xs text-[var(--muted-foreground)]">
                    {ach.details.map((detail) => (
                      <li key={detail}>• {detail}</li>
                    ))}
                  </ul>
                </div>

                {ach.linkHref && (
                  <div className="mt-4 pt-2">
                    <a
                      href={ach.linkHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[var(--accent)] hover:underline"
                    >
                      <span>{ach.linkLabel ?? "View Profile"}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </article>
            </MotionReveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
