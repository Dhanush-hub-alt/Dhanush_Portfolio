"use client";

import { ArrowUpRight, Download, FileText, Mail } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BackToTop } from "@/components/layout/BackToTop";
import { ThemeSwitcher } from "@/components/theme/ThemeSwitcher";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { PRIMARY_NAV_ITEMS } from "@/config/navigation";
import { PROFILE } from "@/config/portfolio";

export function Footer() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  if (!isHomePage) {
    return (
      <footer className="border-t border-[var(--border)] bg-[var(--background)]">
        <Container className="py-6">
          <p className="text-center text-xs text-[var(--muted-foreground)]">
            © 2026 Dhanush Kumar Boopathi.
          </p>
        </Container>
      </footer>
    );
  }

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)]">
      {/* Mobile & Tablet compact footer */}
      <Container className="py-6 lg:hidden">
        <p className="text-center text-xs text-[var(--muted-foreground)]">
          © 2026 Dhanush Kumar Boopathi.
        </p>
      </Container>

      {/* Desktop full footer */}
      <Container className="hidden py-14 lg:block">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo />
            <p className="max-w-md text-sm leading-relaxed text-[var(--muted-foreground)]">
              {PROFILE.bioShort}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <ButtonLink href={PROFILE.emailHref} variant="primary" size="sm">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </ButtonLink>
              <ButtonLink
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                variant="outline"
                size="sm"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </ButtonLink>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-8 lg:col-span-8">
            <div>
              <h3 className="font-mono-tech mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                Navigation
              </h3>
              <ul className="space-y-2 text-sm">
                {PRIMARY_NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/resume"
                    className="inline-flex items-center gap-1 text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Resume</span>
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono-tech mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                Profiles
              </h3>
              <ul className="space-y-2 text-sm">
                {PROFILE.socialLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-1 text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
                    >
                      <span>{link.label}</span>
                      {link.external && <ArrowUpRight className="h-3 w-3" aria-hidden="true" />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-6">
              <div>
                <h3 className="font-mono-tech mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                  Appearance
                </h3>
                <ThemeSwitcher />
              </div>
              <div className="flex items-center gap-3">
                <BackToTop />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[var(--border)] pt-6 text-center text-xs text-[var(--muted-foreground)]">
          <p>© 2026 Dhanush Kumar Boopathi.</p>
        </div>
      </Container>
    </footer>
  );
}
