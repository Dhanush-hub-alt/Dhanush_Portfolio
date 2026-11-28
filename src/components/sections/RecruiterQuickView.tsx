"use client";

import {
  Award,
  Briefcase,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Mail,
  Phone,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useWorkspaceUI } from "@/components/layout/WorkspaceUIProvider";
import { Badge, ButtonLink } from "@/components/ui/Button";
import { PROFILE } from "@/config/portfolio";
import { INTERNSHIPS } from "@/data/experience";
import { PROJECTS } from "@/data/projects";

export function RecruiterQuickView() {
  const { recruiterViewOpen, setRecruiterViewOpen } = useWorkspaceUI();
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!recruiterViewOpen) return;
    setTimeout(() => closeRef.current?.focus(), 10);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setRecruiterViewOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [recruiterViewOpen, setRecruiterViewOpen]);

  if (!recruiterViewOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Recruiter Quick-View Summary"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={() => setRecruiterViewOpen(false)}
    >
      <div
        className="no-scrollbar max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 shadow-[var(--shadow-lg)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
          <div>
            <Badge tone="crimson" className="mb-2">
              <Briefcase className="h-3 w-3" aria-hidden="true" />
              Recruiter Quick-View
            </Badge>
            <h2 className="font-display text-2xl font-bold text-[var(--foreground)]">
              {PROFILE.fullName}
            </h2>
            <p className="mt-1 text-sm text-[var(--muted-foreground)]">
              {PROFILE.role} • {PROFILE.status}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setRecruiterViewOpen(false)}
            aria-label="Close Recruiter Quick-View"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="surface-card rounded-lg p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)] font-mono-tech">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Education</span>
            </div>
            <p className="mt-2 font-display text-sm font-semibold text-[var(--foreground)]">
              {PROFILE.degree}
            </p>
            <p className="mt-1 text-xs text-[var(--muted-foreground)]">{PROFILE.institution}</p>
            <p className="mt-1 font-mono-tech text-xs text-[var(--muted-foreground)]">
              {PROFILE.educationDuration} • {PROFILE.location}
            </p>
          </div>

          <div className="surface-card rounded-lg p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)] font-mono-tech">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>Standout Credentials</span>
            </div>
            <ul className="mt-2 space-y-1.5 text-xs text-[var(--foreground)]">
              <li>• NPTEL Programming in Java: Elite + Gold, Top 1% & College Topper Award</li>
              <li>• LeetCode: 600+ problems solved</li>
              <li>• Innovation Day: Special Category Award (certificate & prize)</li>
            </ul>
          </div>

          <div className="surface-card rounded-lg p-4">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Primary Technical Strengths
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {[
                "Java",
                "Python",
                "JavaScript",
                "React.js",
                "Node.js",
                "FastAPI",
                "SQL",
                "Data Structures & Algorithms",
                "Deep Learning & Grad-CAM",
              ].map((tech) => (
                <Badge key={tech} tone="neutral">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          <div className="surface-card rounded-lg p-4">
            <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Internships
            </p>
            <ul className="mt-2 space-y-2 text-xs">
              {INTERNSHIPS.map((intern) => (
                <li key={intern.id}>
                  <p className="font-semibold text-[var(--foreground)]">{intern.role}</p>
                  <p className="text-[var(--muted-foreground)]">{intern.organization}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-5 surface-card rounded-lg p-4">
          <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            Featured Projects
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {PROJECTS.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                onClick={() => setRecruiterViewOpen(false)}
                className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] p-3 transition-colors hover:border-[var(--primary)]"
              >
                <p className="font-mono-tech text-[10px] text-[var(--accent)]">{project.year}</p>
                <p className="mt-0.5 font-display text-sm font-semibold text-[var(--foreground)]">
                  {project.shortName}
                </p>
                <p className="mt-1 line-clamp-2 text-xs text-[var(--muted-foreground)]">
                  {project.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
          <div className="flex flex-wrap gap-2">
            <ButtonLink
              href={PROFILE.resumePath}
              download={PROFILE.resumeFileName}
              variant="primary"
              size="sm"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Resume</span>
            </ButtonLink>
            <ButtonLink
              href="/resume"
              variant="outline"
              size="sm"
              onClick={() => setRecruiterViewOpen(false)}
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Preview Resume</span>
            </ButtonLink>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <a
              href={PROFILE.emailHref}
              className="inline-flex items-center gap-1 text-[var(--foreground)] hover:text-[var(--accent)]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
            <a
              href={PROFILE.phoneHref}
              className="inline-flex items-center gap-1 text-[var(--foreground)] hover:text-[var(--accent)]"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{PROFILE.phone}</span>
            </a>
            <a
              href="https://www.linkedin.com/in/dhanush-kumar-b-3058962bb/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
