import { ArrowRight, Compass, FileText, GraduationCap } from "lucide-react";
import type { Metadata } from "next";
import { ProfilePortrait } from "@/components/hero/ProfilePortrait";
import { AboutSection } from "@/components/sections/AboutSection";
import { Badge, ButtonLink } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Section";
import { PROFILE } from "@/config/portfolio";
import { EDUCATION } from "@/data/education";

export const metadata: Metadata = {
  title: "About",
  description:
    "Academic background, engineering philosophy, and verified profile information for Dhanush Kumar B.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-[var(--border)] py-14 sm:py-18">
        <Container>
          <div className="mb-10 text-center">
            <Badge tone="crimson">About // {PROFILE.monogram}</Badge>
            <h1 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
              About Dhanush Kumar B
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">
              {PROFILE.bioShort}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/projects" variant="primary" size="md">
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/resume" variant="outline" size="md">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>View Resume</span>
              </ButtonLink>
            </div>
          </div>

          <div className="mx-auto max-w-md">
            <ProfilePortrait variant="about" />
          </div>
        </Container>
      </section>

      <AboutSection />

      <Section
        labelledBy="philosophy-heading"
        className="border-t border-[var(--border)]"
      >
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2">
                <Compass className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                  Engineering Philosophy
                </p>
              </div>
              <h2
                id="philosophy-heading"
                className="font-display text-2xl font-bold text-[var(--foreground)] sm:text-3xl"
              >
                How I approach software development.
              </h2>
              <ul className="space-y-3 pt-2">
                {PROFILE.engineeringPhilosophy.map((item, idx) => (
                  <li key={idx} className="surface-card rounded-xl p-4 text-sm text-[var(--foreground)]">
                    <span className="font-mono-tech mr-2 text-xs font-semibold text-[var(--accent)]">
                      0{idx + 1}.
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                  Academic Background
                </p>
              </div>
              <h2 className="font-display text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
                Education Milestones
              </h2>
              <div className="space-y-3 pt-2">
                {EDUCATION.map((edu) => (
                  <article key={edu.id} className="surface-card rounded-xl p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge tone="neutral">{edu.level}</Badge>
                      <span className="font-mono-tech text-xs text-[var(--accent)]">
                        {edu.duration}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-[var(--foreground)]">
                      {edu.qualification}
                    </h3>
                    <p className="text-sm text-[var(--muted-foreground)]">
                      {edu.institution} — {edu.location}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
