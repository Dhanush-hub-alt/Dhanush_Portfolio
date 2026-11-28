"use client";

import {
  ArrowRight,
  Briefcase,
  Code2,
  Download,
  ExternalLink,
  FileText,
  Mail,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { ProfilePortrait } from "@/components/hero/ProfilePortrait";
import { useWorkspaceUI } from "@/components/layout/WorkspaceUIProvider";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { PROFILE } from "@/config/portfolio";

const PIPELINE_NODES = [
  { step: "01", label: "Java", detail: "Core OOP & Top 1% NPTEL" },
  { step: "02", label: "Problem Solving", detail: "600+ LeetCode & DSA" },
  { step: "03", label: "Full Stack", detail: "React, Node.js, FastAPI" },
  { step: "04", label: "Artificial Intelligence", detail: "Deep Learning & Grad-CAM" },
] as const;

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const { setRecruiterViewOpen } = useWorkspaceUI();

  const heroSocials = PROFILE.socialLinks.filter((s) =>
    ["github", "linkedin", "leetcode", "email"].includes(s.id)
  );

  const getIcon = (id: string) => {
    switch (id) {
      case "github":
        return GitHubIcon;
      case "linkedin":
        return LinkedInIcon;
      case "leetcode":
        return Code2;
      default:
        return Mail;
    }
  };

  return (
    <section
      id="introduction"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-6 pb-14 sm:pt-10 sm:pb-18"
    >
      {/* Subtle Crimson Radial Illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #CE1212 0%, transparent 70%)" }}
      />

      <Container className="relative">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Portrait: centered on right side on desktop and slightly lower than top edge */}
          <motion.div
            initial={prefersReducedMotion ? false : { y: 8 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.35 }}
            className="order-first flex justify-center lg:order-last lg:col-span-5 lg:pt-8"
          >
            <ProfilePortrait priority variant="hero" />
          </motion.div>

          <div className="order-last lg:order-first lg:col-span-7 space-y-5">
            <motion.div
              initial={prefersReducedMotion ? false : { y: 8 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                01 / INTRODUCTION
              </span>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.35, delay: 0.04 }}
            >
              <p className="font-mono-tech mb-2 text-sm text-[var(--muted-foreground)]">
                Hello, I&apos;m
              </p>
              <h1
                id="hero-heading"
                className="font-display whitespace-nowrap font-bold uppercase tracking-tight text-[var(--foreground)]"
                style={{ fontSize: "clamp(1.12rem, 3.05vw, 2.6rem)", lineHeight: 1.08 }}
              >
                DHANUSH KUMAR <span className="text-[var(--primary)]">BOOPATHI</span>
              </h1>
              <p className="font-display mt-3 text-lg font-medium tracking-tight text-[var(--foreground)] sm:text-xl">
                {PROFILE.status}.
              </p>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { y: 8 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.35, delay: 0.08 }}
              className="max-w-2xl text-sm leading-relaxed text-[var(--muted-foreground)] sm:text-base"
            >
              {PROFILE.heroStatement}{" "}
              <span className="text-[var(--foreground)]">{PROFILE.heroSubheadline}</span>
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={prefersReducedMotion ? false : { y: 8 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.35, delay: 0.12 }}
              className="grid grid-cols-2 gap-2.5 pt-1 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center"
            >
              <ButtonLink
                href="/#projects"
                variant="primary"
                size="lg"
                className="col-span-2 min-h-[44px] w-full lg:w-auto"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>

              <ButtonLink
                href="/resume"
                variant="outline"
                size="lg"
                className="min-h-[44px] w-full lg:w-auto"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>View Resume</span>
              </ButtonLink>

              <ButtonLink
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                variant="outline"
                size="lg"
                className="min-h-[44px] w-full lg:w-auto"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </ButtonLink>

              <ButtonLink
                href="/contact"
                variant="outline"
                size="lg"
                className="min-h-[44px] w-full lg:w-auto"
              >
                <span>Connect With Me</span>
              </ButtonLink>

              <button
                type="button"
                onClick={() => setRecruiterViewOpen(true)}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--accent)] lg:hidden cursor-pointer"
              >
                <Briefcase className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>Recruiter View</span>
              </button>
            </motion.div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="font-mono-tech mr-1 text-xs uppercase tracking-wider text-[var(--muted-foreground)]">
                Profiles:
              </span>
              {heroSocials.map((social) => {
                const Icon = getIcon(social.id);
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.external ? "_blank" : undefined}
                    rel={social.external ? "noopener noreferrer" : undefined}
                    aria-label={`${social.label} — ${social.handle}`}
                    title={`${social.label}: ${social.handle}`}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--foreground)] transition-colors hover:border-[var(--primary)] hover:text-[var(--accent)]"
                  >
                    <Icon className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span>{social.label}</span>
                    {social.external && (
                      <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Signature Engineering Pipeline Visual */}
            <div className="pt-2">
              <p className="font-mono-tech mb-2.5 text-[11px] uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
                Engineering Focus Architecture
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {PIPELINE_NODES.map((node, idx) => (
                  <div
                    key={node.step}
                    className="relative rounded-lg border border-[var(--border)] bg-[var(--surface)]/95 p-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[10px] font-semibold text-[var(--accent)]">
                        {node.step}
                      </span>
                      {idx < PIPELINE_NODES.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="hidden font-mono-tech text-xs text-[var(--primary)] sm:inline"
                        >
                          →
                        </span>
                      )}
                    </div>
                    <p className="mt-1 font-display text-sm font-semibold text-[var(--foreground)]">
                      {node.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[var(--muted-foreground)]">
                      {node.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
