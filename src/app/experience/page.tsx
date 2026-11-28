import type { Metadata } from "next";
import { ExperienceSection } from "@/components/experience/ExperienceSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { Badge } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Experience & Training",
  description:
    "Internships at IIT Ropar and Six Phrase EduTech Private Limited, technical training programs, education, and engineering journey of Dhanush Kumar B.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <>
      <section className="border-b border-[var(--border)] py-14 sm:py-18">
        <Container className="text-center">
          <Badge tone="crimson">Experience & Training</Badge>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Internships, Training & Engineering Journey
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[var(--muted-foreground)]">
            Clear separation between industry internships and technical training attendance, paired
            with my educational timeline and engineering milestones.
          </p>
        </Container>
      </section>

      <ExperienceSection showFullJourney />
      <EducationSection />
    </>
  );
}
