import type { Metadata } from "next";
import { CertificationsSection } from "@/components/achievements/CertificationsSection";
import { Badge } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "Verified Oracle, HackerRank, and NPTEL certifications completed by Dhanush Kumar B.",
  alternates: { canonical: "/certifications" },
};

export default function CertificationsPage() {
  return (
    <>
      <section className="border-b border-[var(--border)] py-14 sm:py-18">
        <Container className="text-center">
          <Badge tone="crimson">Certifications</Badge>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Verified Technical Credentials
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[var(--muted-foreground)]">
            Filter certifications by issuer across Oracle, HackerRank, and NPTEL. Ambiguous medal
            tiers are intentionally left neutral until verified against original certificates.
          </p>
        </Container>
      </section>

      <CertificationsSection showHeading={false} />
    </>
  );
}
