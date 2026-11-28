"use client";

import { BadgeCheck, ExternalLink, Info, X } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Section";
import { CERTIFICATIONS } from "@/data/certifications";
import { cn } from "@/lib/utils/cn";
import type { Certification, CertificationIssuer } from "@/types/portfolio";

const ISSUERS: CertificationIssuer[] = ["All", "NPTEL", "HackerRank", "Oracle"];

export function CertificationsSection({ showHeading = true }: { showHeading?: boolean }) {
  const [selectedIssuer, setSelectedIssuer] = useState<CertificationIssuer>("All");
  const [activeCert, setActiveCert] = useState<Certification | null>(null);

  const visibleCerts =
    selectedIssuer === "All"
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.issuer === selectedIssuer);

  return (
    <Section
      id="certifications"
      labelledBy={showHeading ? "certifications-heading" : undefined}
      className="border-t border-[var(--border)]"
    >
      <Container>
        {showHeading && (
          <div className="mb-10 border-b border-[var(--border)] pb-5 text-center">
            <h2
              id="certifications-heading"
              className="font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl"
            >
              Certifications
            </h2>
          </div>
        )}

        <div
          role="tablist"
          aria-label="Filter certifications by issuer"
          className="mb-8 flex flex-wrap justify-center gap-2"
        >
          {ISSUERS.map((issuer) => {
            const active = selectedIssuer === issuer;
            const count =
              issuer === "All"
                ? CERTIFICATIONS.length
                : CERTIFICATIONS.filter((c) => c.issuer === issuer).length;
            return (
              <button
                key={issuer}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedIssuer(issuer)}
                className={cn(
                  "min-h-[38px] rounded-md border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  active
                    ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:border-[var(--primary)] hover:text-[var(--foreground)]"
                )}
              >
                {issuer} ({count})
              </button>
            );
          })}
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCerts.map((cert) => (
            <article
              key={cert.id}
              className="surface-card flex flex-col justify-between rounded-xl p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge tone={cert.issuer === "Oracle" ? "crimson" : "neutral"}>
                    {cert.issuer}
                  </Badge>
                  <span className="font-mono-tech text-[10px] text-[var(--muted-foreground)]">
                    {cert.category}
                  </span>
                </div>

                <h3 className="mt-3 flex items-start gap-2 font-display text-base font-semibold text-[var(--foreground)]">
                  <BadgeCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{cert.title}</span>
                </h3>

                {cert.classification && (
                  <p className="mt-1.5 font-mono-tech text-xs font-medium text-[var(--accent)]">
                    {cert.classification}
                  </p>
                )}

                <p className="mt-2 text-xs leading-relaxed text-[var(--muted-foreground)]">
                  {cert.summary}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  className="inline-flex min-h-[32px] items-center gap-1.5 font-mono-tech text-xs font-medium text-[var(--accent)] hover:underline cursor-pointer"
                >
                  <Info className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Details</span>
                </button>
                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--foreground)] hover:text-[var(--accent)]"
                  >
                    <span>Verify</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {activeCert && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCert.title} certification details`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setActiveCert(null)}
          >
            <div
              className="w-full max-w-lg rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 shadow-[var(--shadow-lg)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
                <div>
                  <Badge tone="crimson">{activeCert.issuer}</Badge>
                  <h4 className="mt-2 font-display text-xl font-bold text-[var(--foreground)]">
                    {activeCert.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certification details"
                  className="inline-flex h-9 w-9 items-center justify-center rounded border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4 space-y-3 text-sm">
                <p className="text-[var(--muted-foreground)]">{activeCert.summary}</p>
                {activeCert.classification && (
                  <p className="font-mono-tech text-xs text-[var(--accent)]">
                    Classification: {activeCert.classification}
                  </p>
                )}
                {activeCert.note && (
                  <div className="rounded-md border border-[var(--border)] bg-[var(--surface)] p-3 text-xs text-[var(--muted-foreground)]">
                    <strong className="text-[var(--foreground)]">Verification Note:</strong>{" "}
                    {activeCert.note}
                  </div>
                )}
                {!activeCert.verificationUrl && !activeCert.certificateFile && (
                  <p className="text-xs text-[var(--muted-foreground)]">
                    Original certificate verification link or PDF file has not yet been attached to
                    this portfolio entry.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}
