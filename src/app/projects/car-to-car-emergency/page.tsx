import { ArrowLeft, ArrowRight, CheckCircle2, MapPin, Radio, ShieldAlert } from "lucide-react";
import type { Metadata } from "next";
import {
  CarPileupAlertSim,
  InteractiveArchitecture,
} from "@/components/projects/ProjectArchitecture";
import { CarEmergencyIllustration } from "@/components/projects/ProjectIllustrations";
import { Badge, ButtonLink } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Section";
import { getProjectBySlug } from "@/data/projects";

export const metadata: Metadata = {
  title: "Car-to-Car Emergency System — Case Study",
  description:
    "Case study for Car-to-Car Emergency Communication System in Case of Car Pileup (2025) featuring React, Node.js, Google Maps integration, and 1 km cascading alerts.",
  alternates: { canonical: "/projects/car-to-car-emergency" },
};

export default function CarEmergencyCaseStudyPage() {
  const project = getProjectBySlug("car-to-car-emergency")!;

  return (
    <article>
      <header className="border-b border-[var(--border)] py-12 sm:py-18">
        <Container>
          <div className="mb-6 flex justify-center">
            <ButtonLink href="/projects" variant="ghost" size="sm">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Projects</span>
            </ButtonLink>
          </div>

          <div className="mb-10 text-center">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Badge tone="crimson">Case Study {project.number}</Badge>
              <Badge tone="neutral">{project.year}</Badge>
              <span className="font-mono-tech text-xs text-[var(--muted-foreground)]">
                {project.category}
              </span>
            </div>

            <h1 className="mx-auto mt-4 max-w-4xl font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
              {project.name}
            </h1>

            <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-[var(--muted-foreground)] sm:text-lg">
              {project.overview}
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-1.5">
              {project.technologies.map((tech) => (
                <Badge key={tech} tone="neutral">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          <div className="mx-auto max-w-2xl">
            <CarEmergencyIllustration />
          </div>
        </Container>
      </header>

      <Section>
        <Container className="space-y-12">
          {/* Problem & Solution */}
          <div className="grid gap-6 md:grid-cols-2">
            <section className="surface-card rounded-xl p-6">
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                01 / Road Safety Problem Statement
              </p>
              <h2 className="mt-2 font-display text-xl font-bold text-[var(--foreground)]">
                Delayed Visibility in Fog & Multi-Vehicle Pileups
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
                {project.problemStatement}
              </p>
            </section>

            <section className="surface-card rounded-xl p-6">
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                02 / Proposed Solution
              </p>
              <h2 className="mt-2 font-display text-xl font-bold text-[var(--foreground)]">
                Sensor Telemetry & 1 km Cascading Relay
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
                {project.solutionOverview}
              </p>
            </section>
          </div>

          {/* Interactive 3-Vehicle Cascading Alert Simulation */}
          <section className="space-y-4">
            <div>
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                03 / Cascading Notification Concept
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[var(--foreground)]">
                Interactive 3-Vehicle Alert Propagation Demonstration
              </h2>
            </div>
            <CarPileupAlertSim />
          </section>

          {/* Details Breakdown */}
          <div className="grid gap-6 lg:grid-cols-3">
            <section className="surface-card rounded-xl p-6">
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <Radio className="h-4 w-4" aria-hidden="true" />
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider">
                  Sensor-Data Integration
                </p>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold text-[var(--foreground)]">
                Accident, Fog & Impact Context
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-[var(--muted-foreground)]">
                Receives hardware sensor telemetry reporting accident location, fog density, and
                impact level so drivers see both where an incident occurred and environmental
                severity. Specific sensor hardware models and latency measurements are omitted
                since they are not specified in the resume.
              </p>
            </section>

            <section className="surface-card rounded-xl p-6">
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider">
                  Map Integration
                </p>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold text-[var(--foreground)]">
                Live Google Maps Visualization
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-[var(--muted-foreground)]">
                Integrates Google Maps inside the React frontend to visualize incident locations
                alongside driver notifications and successive 1 km alert zones powered by Node.js
                and JavaScript.
              </p>
            </section>

            <section className="surface-card rounded-xl p-6">
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider">
                  Verified Capabilities
                </p>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold text-[var(--foreground)]">
                Documented Feature Scope
              </h3>
              <ul className="mt-3 space-y-2 text-xs text-[var(--muted-foreground)]">
                {project.highlights.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* Interactive Conceptual Architecture */}
          <InteractiveArchitecture
            nodes={project.architectureNodes}
            disclaimer={project.conceptualDisclaimer}
          />

          {/* Reliability & Future Proposals */}
          <div className="grid gap-6 md:grid-cols-2">
            <section className="surface-card rounded-xl p-6">
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider">
                  System Reliability Considerations
                </p>
              </div>
              <ul className="mt-3 space-y-2.5 text-sm text-[var(--muted-foreground)]">
                {project.technicalConsiderations.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </section>

            <section className="surface-card rounded-xl p-6">
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Future Enhancement Proposals (Not Yet Implemented)
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-[var(--muted-foreground)]">
                {project.futureEnhancements.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* Related Project Navigation */}
          <div className="surface-elevated flex flex-wrap items-center justify-between gap-4 rounded-xl p-6">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-wider text-[var(--accent)]">
                Previous Case Study
              </p>
              <p className="mt-1 font-display text-lg font-semibold text-[var(--foreground)]">
                AgriCare AI — Crops Disease Prediction System (2026)
              </p>
            </div>
            <ButtonLink href="/projects/agricare-ai" variant="primary" size="md">
              <span>Explore AgriCare AI</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </article>
  );
}
