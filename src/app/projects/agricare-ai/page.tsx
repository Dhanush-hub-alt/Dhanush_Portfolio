import { ArrowLeft, ArrowRight, CheckCircle2, Eye, Globe, ShieldAlert } from "lucide-react";
import type { Metadata } from "next";
import {
  AgriCareWorkflowSim,
  InteractiveArchitecture,
} from "@/components/projects/ProjectArchitecture";
import { AgriCareIllustration } from "@/components/projects/ProjectIllustrations";
import { Badge, ButtonLink } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Section";
import { getProjectBySlug } from "@/data/projects";

export const metadata: Metadata = {
  title: "AgriCare AI — Case Study",
  description:
    "Case study for AgriCare AI — Crops Disease Prediction System built with FastAPI, React, Deep Learning, Grad-CAM, and support for 8 Indian languages.",
  alternates: { canonical: "/projects/agricare-ai" },
};

export default function AgriCareCaseStudyPage() {
  const project = getProjectBySlug("agricare-ai")!;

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
            <AgriCareIllustration />
          </div>
        </Container>
      </header>

      <Section>
        <Container className="space-y-12">
          {/* Problem & Solution */}
          <div className="grid gap-6 md:grid-cols-2">
            <section className="surface-card rounded-xl p-6">
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                01 / Problem Addressed
              </p>
              <h2 className="mt-2 font-display text-xl font-bold text-[var(--foreground)]">
                Accessible Disease Triage & Language Barriers
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
                {project.problemStatement}
              </p>
            </section>

            <section className="surface-card rounded-xl p-6">
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                02 / Proposed Software Solution
              </p>
              <h2 className="mt-2 font-display text-xl font-bold text-[var(--foreground)]">
                Full-Stack Multilingual AI Platform
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
                {project.solutionOverview}
              </p>
            </section>
          </div>

          {/* Interactive Conceptual AI Workflow */}
          <section className="space-y-4">
            <div>
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                03 / AI Workflow
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[var(--foreground)]">
                Crop Image → AI Prediction → Grad-CAM Visualization → Severity Estimation → Report
              </h2>
            </div>
            <AgriCareWorkflowSim />
          </section>

          {/* Reported Functionality + Explainable AI + Multilingual */}
          <div className="grid gap-6 lg:grid-cols-3">
            <section className="surface-card rounded-xl p-6">
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider">
                  Reported Functionality
                </p>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold text-[var(--foreground)]">
                Verified Platform Capabilities
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--muted-foreground)]">
                {project.highlights.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </section>

            <section className="surface-card rounded-xl p-6">
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <Eye className="h-4 w-4" aria-hidden="true" />
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider">
                  Explainable AI & Grad-CAM
                </p>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold text-[var(--foreground)]">
                Visual Attribution Context
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-[var(--muted-foreground)]">
                Grad-CAM (Gradient-weighted Class Activation Mapping) produces spatial heatmaps
                indicating which regions of a crop image contributed most strongly to a neural
                network&apos;s prediction. While helpful for visual interpretability, Grad-CAM
                visualizations alone do not establish clinical/agronomic localization precision or
                severity estimation accuracy.
              </p>
            </section>

            <section className="surface-card rounded-xl p-6">
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <Globe className="h-4 w-4" aria-hidden="true" />
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider">
                  Multilingual & User Features
                </p>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold text-[var(--foreground)]">
                8 Indian Languages & 10 Crops
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-[var(--muted-foreground)]">
                Designed around practical usability: supports 10 crops, user authentication,
                persisted prediction history, a built-in disease dictionary, downloadable PDF
                reports, and localization across 8 Indian languages. Specific model metrics and
                dataset sizes are omitted because they are not reported in the resume.
              </p>
            </section>
          </div>

          {/* Interactive Conceptual Architecture */}
          <InteractiveArchitecture
            nodes={project.architectureNodes}
            disclaimer={project.conceptualDisclaimer}
          />

          {/* Considerations & Future Proposals */}
          <div className="grid gap-6 md:grid-cols-2">
            <section className="surface-card rounded-xl p-6">
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider">
                  Technical Considerations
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
                Next Case Study
              </p>
              <p className="mt-1 font-display text-lg font-semibold text-[var(--foreground)]">
                Car-to-Car Emergency Communication System in Case of Car Pileup (2025)
              </p>
            </div>
            <ButtonLink href="/projects/car-to-car-emergency" variant="primary" size="md">
              <span>Explore Next Case Study</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </Container>
      </Section>
    </article>
  );
}
