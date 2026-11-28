import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { Badge } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Dhanush Kumar B via email, phone, LinkedIn, GitHub, LeetCode, or direct inquiry form.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-[var(--border)] py-14 sm:py-16">
        <Container className="text-center">
          <Badge tone="crimson">Contact & Collaboration</Badge>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Get in Touch
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[var(--muted-foreground)]">
            Connect regarding software engineering internships, graduate opportunities, or technical
            collaborations.
          </p>
        </Container>
      </section>

      <ContactSection showHeading={false} />
    </>
  );
}
