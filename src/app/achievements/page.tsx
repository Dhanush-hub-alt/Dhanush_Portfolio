import type { Metadata } from "next";
import { AchievementsAndCerts } from "@/components/achievements/AchievementsAndCerts";
import { HighlightsBento } from "@/components/achievements/HighlightsBento";
import { Badge } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "NPTEL Programming in Java Elite + Gold (Top 1%), 600+ LeetCode problems solved, Innovation Day Special Category Award, and NPTEL recognitions.",
  alternates: { canonical: "/achievements" },
};

export default function AchievementsPage() {
  return (
    <>
      <section className="border-b border-[var(--border)] py-14 sm:py-18">
        <Container className="text-center">
          <Badge tone="crimson">Achievements & Milestones</Badge>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Verified Academic & Coding Milestones
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[var(--muted-foreground)]">
            Every distinction listed here is grounded directly in my resume—combining national
            NPTEL Top 1% performance, college recognition, algorithmic consistency on LeetCode, and
            project presentation awards.
          </p>
        </Container>
      </section>

      <HighlightsBento />
      <AchievementsAndCerts />
    </>
  );
}
