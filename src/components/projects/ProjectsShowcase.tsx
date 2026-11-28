import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import Link from "next/link";
import { MotionReveal } from "@/components/animations/MotionPrimitives";
import {
  AgriCareIllustration,
  CarEmergencyIllustration,
} from "@/components/projects/ProjectIllustrations";
import { Badge, ButtonLink } from "@/components/ui/Button";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { PROJECTS } from "@/data/projects";

export function ProjectsShowcase({
  eyebrow = "04 / SELECTED WORK",
  title = "Ideas into impact.",
  description = "Full-stack and applied AI systems built around practical real-world problems. Repository and live deployment links are intentionally omitted where public URLs are not yet verified.",
  showHeading = true,
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  showHeading?: boolean;
}) {
  const agricare = PROJECTS[0]!;
  const carSystem = PROJECTS[1]!;

  return (
    <Section
      id="projects"
      labelledBy={showHeading ? "projects-heading" : undefined}
      className={showHeading ? undefined : "pt-3 pb-14 sm:pt-4 sm:pb-18"}
    >
      <Container>
        {showHeading && (
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            headingId="projects-heading"
            description={description}
            action={
              <ButtonLink href="/projects" variant="outline" size="sm">
                <span>All Case Studies</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </ButtonLink>
            }
          />
        )}

        <div className="space-y-8">
          {/* Featured Large Layout — AgriCare AI */}
          <MotionReveal>
            <article className="surface-elevated overflow-hidden rounded-2xl p-6 sm:p-8">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-6 space-y-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="crimson">Featured Project • {agricare.year}</Badge>
                    <span className="font-mono-tech text-xs text-[var(--muted-foreground)]">
                      {agricare.category}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
                    {agricare.name}
                  </h3>

                  <p className="text-sm leading-relaxed text-[var(--muted-foreground)] sm:text-base">
                    {agricare.summary}
                  </p>

                  <ul className="grid gap-2 text-xs text-[var(--foreground)] sm:grid-cols-2">
                    {agricare.highlights.slice(0, 6).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {agricare.technologies.map((tech) => (
                      <Badge key={tech} tone="neutral">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="pt-2">
                    <ButtonLink href={`/projects/${agricare.slug}`} variant="primary" size="md">
                      <span>Read Case Study</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <Link
                    href={`/projects/${agricare.slug}`}
                    aria-label={`Open ${agricare.shortName} case study`}
                    className="block transition-transform duration-200 hover:scale-[1.01]"
                  >
                    <AgriCareIllustration />
                  </Link>
                </div>
              </div>
            </article>
          </MotionReveal>

          {/* Project 02 — Car-to-Car Emergency Communication System */}
          <MotionReveal delay={0.08}>
            <article className="surface-card overflow-hidden rounded-2xl p-6 sm:p-8">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="order-2 lg:order-1 lg:col-span-6">
                  <Link
                    href={`/projects/${carSystem.slug}`}
                    aria-label={`Open ${carSystem.shortName} case study`}
                    className="block transition-transform duration-200 hover:scale-[1.01]"
                  >
                    <CarEmergencyIllustration />
                  </Link>
                </div>

                <div className="order-1 lg:order-2 lg:col-span-6 space-y-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="neutral">
                      <Layers className="h-3 w-3" aria-hidden="true" />
                      Project {carSystem.number} • {carSystem.year}
                    </Badge>
                    <span className="font-mono-tech text-xs text-[var(--muted-foreground)]">
                      {carSystem.category}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
                    {carSystem.name}
                  </h3>

                  <p className="text-sm leading-relaxed text-[var(--muted-foreground)] sm:text-base">
                    {carSystem.summary}
                  </p>

                  <ul className="space-y-2 text-xs text-[var(--foreground)]">
                    {carSystem.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {carSystem.technologies.map((tech) => (
                      <Badge key={tech} tone="neutral">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="pt-2">
                    <ButtonLink href={`/projects/${carSystem.slug}`} variant="outline" size="md">
                      <span>Read Case Study & Interactive Demo</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </article>
          </MotionReveal>
        </div>
      </Container>
    </Section>
  );
}
