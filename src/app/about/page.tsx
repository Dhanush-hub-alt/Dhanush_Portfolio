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
      <section className="pt-6 pb-8 sm:pt-8 sm:pb-12">
        <Container>
          <div className="mb-8 text-center">
            <Badge tone="crimson">About // {PROFILE.monogram}</Badge>
            <h1
              className="mx-auto mt-3 max-w-3xl font-display font-bold tracking-tight text-[var(--foreground)]"
              style={{ fontSize: "clamp(1.5rem, 5.2vw, 3rem)", lineHeight: 1.1 }}
            >
              About Dhanush Kumar B
            </h1>
          </div>

          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <ProfilePortrait priority variant="about" shape="circle" />
            </div>

            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <p className="text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">
                {PROFILE.bioShort}
              </p>

              <div className="grid gap-3 text-left sm:grid-cols-2">
                <div className="surface-card rounded-xl p-4">
                  <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                    Current Program
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-[var(--foreground)]">
                    {PROFILE.degree}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                    {PROFILE.institution} ({PROFILE.educationDuration})
                  </p>
                </div>

                <div className="surface-card rounded-xl p-4">
                  <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                    Key Highlights
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-[var(--foreground)]">
                    NPTEL Top 1% (Java) • 600+ LeetCode
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                    Internships at IIT Ropar &amp; Six Phrase EduTech Pvt. Ltd.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
                {PROFILE.careerInterests.map((interest) => (
                  <Badge key={interest} tone="neutral">
                    {interest}
                  </Badge>
                ))}
              </div>

              <div className="flex flex-wrap justify-center gap-3 pt-1 lg:justify-start">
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
          </div>
        </Container>
      </section>

      <AboutSection />

      <Section labelledBy="philosophy-heading" className="pt-4 sm:pt-6">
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
