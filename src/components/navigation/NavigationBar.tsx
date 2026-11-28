"use client";

import {
  Award,
  Briefcase,
  FileText,
  FolderGit2,
  GraduationCap,
  Home,
  Mail,
  Menu,
  Trophy,
  User,
  X,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { useWorkspaceUI } from "@/components/layout/WorkspaceUIProvider";
import { ThemeSwitcher } from "@/components/theme/ThemeSwitcher";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ButtonLink } from "@/components/ui/Button";
import { PRIMARY_NAV_ITEMS } from "@/config/navigation";
import { cn } from "@/lib/utils/cn";

const NAV_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  "/": Home,
  "/about": User,
  "/projects": FolderGit2,
  "/experience": Briefcase,
  "/education": GraduationCap,
  "/achievements": Trophy,
  "/certifications": Award,
  "/contact": Mail,
};

export function NavigationBar() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const { setRecruiterViewOpen } = useWorkspaceUI();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b transition-all duration-200",
        scrolled
          ? "glass-surface border-[var(--border)] shadow-[var(--shadow-sm)]"
          : "border-transparent bg-[var(--background)]/90 backdrop-blur-sm"
      )}
    >
      <div className="flex h-[70px] w-full items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        {/* Top-left-most, vertically centered */}
        <div className="flex shrink-0 items-center">
          <BrandLogo />
        </div>

        {/* Centered Desktop Navigation with icons & shake-on-hover */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center justify-center gap-0.5 xl:gap-1"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = NAV_ICON_MAP[item.href] ?? Home;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md px-2 py-2 text-xs font-medium transition-all duration-200 xl:px-2.5 xl:text-sm",
                  active
                    ? "text-[var(--accent)]"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-0 rounded-md transition-all duration-250",
                    active
                      ? "bg-[var(--accent-soft)] opacity-100 scale-100"
                      : "bg-[var(--accent-soft)]/75 opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100"
                  )}
                />

                <span className="nav-icon-shake-target relative z-10">
                  <Icon className="h-3.5 w-3.5 xl:h-4 xl:w-4" aria-hidden="true" />
                </span>

                <span className="relative z-10 transition-transform duration-200 group-hover:-translate-y-[1px]">
                  {item.label}
                </span>

                {active ? (
                  prefersReducedMotion ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2 -bottom-[1px] z-10 h-[2px] rounded-full bg-[var(--primary)]"
                    />
                  ) : (
                    <motion.span
                      layoutId="navbar-active-beam"
                      aria-hidden="true"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-x-2 -bottom-[1px] z-10 h-[2px] rounded-full bg-[var(--primary)] shadow-[0_0_8px_rgba(206,18,18,0.65)]"
                    />
                  )
                ) : (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-2 -bottom-[1px] z-10 h-[2px] origin-center scale-x-0 rounded-full bg-[var(--primary)] transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Top-right-most: Recruiter View, Borderless Theme Icon, Resume Button */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setRecruiterViewOpen(true)}
            className="group hidden xl:inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs font-medium text-[var(--foreground)] transition-all duration-200 hover:-translate-y-[1px] hover:border-[var(--primary)] hover:text-[var(--accent)] cursor-pointer"
            title="Open concise recruiter summary"
          >
            <span className="nav-icon-shake-target">
              <Briefcase className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            </span>
            <span>Recruiter</span>
          </button>

          <ThemeSwitcher />

          <ButtonLink
            href="/resume"
            variant="primary"
            size="sm"
            className="group nav-cta-sheen hidden sm:inline-flex transition-all duration-200 hover:-translate-y-[1px] hover:shadow-[0_6px_18px_rgba(206,18,18,0.35)]"
          >
            <span className="nav-icon-shake-target">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span>Resume</span>
          </ButtonLink>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            className="group inline-flex h-10 w-10 items-center justify-center rounded-md border-0 bg-transparent text-[var(--foreground)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--primary)] lg:hidden cursor-pointer"
          >
            <span className="nav-icon-shake-target">
              <Menu className="h-5 w-5" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 flex h-[100dvh] flex-col bg-[var(--background)] pb-[env(safe-area-inset-bottom)] lg:hidden"
        >
          <div className="flex h-[70px] shrink-0 items-center justify-between border-b border-[var(--border)] px-4 sm:px-6">
            <BrandLogo />
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => {
                setMobileOpen(false);
                triggerRef.current?.focus();
              }}
              aria-label="Close navigation menu"
              className="group inline-flex h-11 w-11 items-center justify-center rounded-md border-0 bg-transparent text-[var(--foreground)] hover:bg-[var(--accent-soft)] hover:text-[var(--primary)] cursor-pointer"
            >
              <span className="nav-icon-shake-target">
                <X className="h-5 w-5" aria-hidden="true" />
              </span>
            </button>
          </div>

          <nav
            aria-label="Mobile navigation links"
            className="flex-1 overflow-y-auto px-4 py-5 sm:px-6"
          >
            <ul className="space-y-2">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                const Icon = NAV_ICON_MAP[item.href] ?? Home;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "group flex min-h-[52px] items-center justify-between rounded-lg border px-4 py-3 transition-colors",
                        active
                          ? "border-[var(--primary)] bg-[var(--accent-soft)] text-[var(--accent)]"
                          : "border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <span className="nav-icon-shake-target text-[var(--accent)]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-display text-base font-semibold">{item.label}</p>
                          {item.description && (
                            <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                              {item.description}
                            </p>
                          )}
                        </div>
                      </div>
                      <span className="font-mono-tech text-xs text-[var(--muted-foreground)]">
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[var(--border)] pt-6">
              <ButtonLink
                href="/resume"
                variant="primary"
                size="lg"
                onClick={() => setMobileOpen(false)}
                className="min-h-[48px] w-full"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>View & Download Resume</span>
              </ButtonLink>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setRecruiterViewOpen(true);
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--foreground)] cursor-pointer"
              >
                <Briefcase className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>Recruiter Quick-View</span>
              </button>

              <div className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5">
                <span className="text-sm font-medium text-[var(--foreground)]">Theme Mode</span>
                <ThemeSwitcher />
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
