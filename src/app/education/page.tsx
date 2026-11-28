import type { Metadata } from "next";
import { EducationSection } from "@/components/sections/EducationSection";
import { Badge } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Academic history and degree details for Dhanush Kumar B at Nandha College of Technology (Autonomous) and Vani Vidyalaya Matriculation Higher Secondary School.",
  alternates: { canonical: "/education" },
};

export default function EducationPage() {
  return (
    <>
      <section className="border-b border-[var(--border)] py-14 sm:py-18">
        <Container className="text-center">
          <Badge tone="crimson">Academic Timeline</Badge>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Education & Academic Foundation
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[var(--muted-foreground)]">
            Verified higher education and schooling timeline grounded directly in my resume.
          </p>
        </Container>
      </section>

      <EducationSection showHeading={false} />
    </>
  );
}
