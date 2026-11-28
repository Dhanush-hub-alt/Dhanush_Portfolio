import type { Metadata } from "next";
import { ProjectsShowcase } from "@/components/projects/ProjectsShowcase";
import { Badge, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies for AgriCare AI (2026) and Car-to-Car Emergency Communication System (2025) by Dhanush Kumar B.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="border-b border-[var(--border)] py-14 sm:py-18">
        <Container className="text-center">
          <Badge tone="crimson">Project Portfolio</Badge>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Selected Engineering Case Studies
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[var(--muted-foreground)]">
            Two major resume-documented systems spanning applied AI explainability and real-time
            road safety communication. Each dedicated case study includes interactive conceptual
            explorers clearly separated from unverified implementation benchmarks.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/projects/agricare-ai" variant="primary" size="sm">
              AgriCare AI (2026)
            </ButtonLink>
            <ButtonLink href="/projects/car-to-car-emergency" variant="outline" size="sm">
              Car-to-Car Emergency System (2025)
            </ButtonLink>
          </div>
        </Container>
      </section>

      <ProjectsShowcase showHeading={false} />
    </>
  );
}
