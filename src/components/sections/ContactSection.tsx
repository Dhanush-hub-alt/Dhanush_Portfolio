"use client";

import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Loader2,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Section";
import { PROFILE } from "@/config/portfolio";
import { contactSchema } from "@/lib/validation/contact";

interface ContactStatusResponse {
  configured: boolean;
  fallbackMailto: string;
}

export function ContactSection({ showHeading = true }: { showHeading?: boolean }) {
  const [copied, setCopied] = useState(false);
  const [providerConfigured, setProviderConfigured] = useState<boolean | null>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [fallbackMailto, setFallbackMailto] = useState<string>(PROFILE.emailHref);

  useEffect(() => {
    fetch("/api/contact")
      .then((res) => res.json())
      .then((data: ContactStatusResponse) => {
        setProviderConfigured(Boolean(data.configured));
        if (data.fallbackMailto) setFallbackMailto(data.fallbackMailto);
      })
      .catch(() => setProviderConfigured(false));
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const buildPrefilledMailto = () => {
    const params = new URLSearchParams();
    params.set("subject", subject.trim() || "Portfolio Inquiry");
    params.set(
      "body",
      [fullName ? `From: ${fullName}` : "", email ? `Reply Email: ${email}` : "", "", message]
        .filter(Boolean)
        .join("\n")
    );
    return `mailto:${PROFILE.email}?${params.toString()}`;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    const parsed = contactSchema.safeParse({
      fullName,
      email,
      subject,
      message,
      website,
    });

    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Please review the form fields.");
      return;
    }

    if (providerConfigured === false) {
      setFallbackMailto(buildPrefilledMailto());
      setFormError("Please use the Open Email Client Draft action below to send your message.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        configured?: boolean;
        message?: string;
        error?: string;
        fallbackMailto?: string;
      };

      if (data.fallbackMailto) {
        setFallbackMailto(data.fallbackMailto);
      }

      if (!response.ok || !data.ok) {
        if (data.configured === false) {
          setProviderConfigured(false);
        }
        setFormError(data.error ?? "Unable to send your message right now.");
      } else {
        setFormSuccess(data.message ?? "Your message was sent successfully.");
        setFullName("");
        setEmail("");
        setSubject("");
        setMessage("");
      }
    } catch {
      setFallbackMailto(buildPrefilledMailto());
      setFormError("Network error while sending message. You can email directly below.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Section
      id="contact"
      labelledBy={showHeading ? "contact-heading" : undefined}
      className={showHeading ? undefined : "pt-3 pb-14 sm:pt-4 sm:pb-18"}
    >
      <Container>
        {showHeading && (
          <div className="mb-10 pb-2 text-center">
            <h2
              id="contact-heading"
              className="font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl"
            >
              Contact
            </h2>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div className="surface-elevated rounded-xl p-6 space-y-5">
              <div>
                <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                  Direct Channels
                </p>
                <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                  Reach out directly via email, phone, or verified developer profiles.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5">
                  <a
                    href={PROFILE.emailHref}
                    className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-[var(--foreground)] hover:text-[var(--accent)]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <span className="truncate">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => void copyEmail()}
                    aria-label="Copy email address"
                    className="inline-flex h-8 shrink-0 items-center gap-1 rounded border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={PROFILE.phoneHref}
                  className="flex items-center gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--accent)]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  <span>{PROFILE.phone}</span>
                </a>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {PROFILE.socialLinks
                  .filter((l) => ["linkedin", "github", "leetcode", "portfolio-v1"].includes(l.id))
                  .map((link) => (
                    <a
                      key={link.id}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--accent)]"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                    </a>
                  ))}
              </div>

              <ButtonLink
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                variant="outline"
                size="md"
                className="w-full"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Original Resume PDF</span>
              </ButtonLink>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card rounded-xl p-6 sm:p-8 space-y-5"
            >
              <div className="border-b border-[var(--border)] pb-4">
                <h3 className="font-display text-xl font-bold text-[var(--foreground)]">
                  Send a Message
                </h3>
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-full-name"
                    className="mb-1.5 block text-xs font-medium text-[var(--foreground)]"
                  >
                    Full Name <span className="text-[var(--accent)]">*</span>
                  </label>
                  <input
                    id="contact-full-name"
                    name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="h-10 w-full rounded-md border border-[var(--border)] bg-[var(--input)] px-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--primary)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-[var(--foreground)]"
                  >
                    Email Address <span className="text-[var(--accent)]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-10 w-full rounded-md border border-[var(--border)] bg-[var(--input)] px-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--primary)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-[var(--foreground)]"
                >
                  Subject <span className="text-[var(--accent)]">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship opportunity, collaboration, or inquiry"
                  className="h-10 w-full rounded-md border border-[var(--border)] bg-[var(--input)] px-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--primary)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-[var(--foreground)]"
                >
                  Message <span className="text-[var(--accent)]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about your team, role, or project..."
                  className="w-full rounded-md border border-[var(--border)] bg-[var(--input)] p-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:border-[var(--primary)] focus:outline-none"
                />
              </div>

              {formError && (
                <div
                  role="alert"
                  className="rounded-md border border-[var(--primary)]/50 bg-[var(--accent-soft)] p-3.5 text-xs text-[var(--foreground)]"
                >
                  {formError}
                </div>
              )}

              {formSuccess && (
                <div
                  role="status"
                  className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] p-3.5 text-xs font-medium text-[var(--foreground)]"
                >
                  {formSuccess}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                {providerConfigured !== false && (
                  <Button type="submit" variant="primary" size="md" disabled={submitting}>
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Send Message</span>
                      </>
                    )}
                  </Button>
                )}

                <ButtonLink
                  href={subject || message || fullName ? buildPrefilledMailto() : fallbackMailto}
                  variant={providerConfigured === false ? "primary" : "outline"}
                  size="md"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Open Email Client Draft</span>
                </ButtonLink>
              </div>
            </form>
          </div>
        </div>
      </Container>
    </Section>
  );
}
