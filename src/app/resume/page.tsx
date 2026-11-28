import type { Metadata } from "next";
import { ResumeViewer } from "@/components/resume/ResumeViewer";
import { Badge } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Preview and download the exact original resume PDF of Dhanush Kumar B (DHANUSH KUMAR B Main Resume.pdf).",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <>
      <section className="pt-6 pb-4 sm:pt-8 sm:pb-6">
        <Container className="text-center">
          <Badge tone="crimson">Official Document</Badge>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Original Resume Preview & Download
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[var(--muted-foreground)]">
            This page serves the exact original PDF without modification or compression, preserving
            all embedded links.
          </p>
        </Container>
      </section>

      <Section className="pt-3 pb-14 sm:pt-4 sm:pb-18">
        <Container>
          <ResumeViewer />
        </Container>
      </Section>
    </>
  );
}
