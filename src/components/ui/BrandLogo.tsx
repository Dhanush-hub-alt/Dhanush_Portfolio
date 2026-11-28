import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";

interface BrandLogoProps {
  href?: string;
  showText?: boolean;
  className?: string;
}

export function BrandLogo({ href = "/", showText = true, className }: BrandLogoProps) {
  const inner = (
    <span className={cn("inline-flex items-center gap-2.5 group", className)}>
      <span className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md border border-[var(--border)] bg-[#ECE8DC] transition-all duration-300 group-hover:scale-105 group-hover:border-[var(--primary)] group-hover:shadow-[0_0_16px_rgba(206,18,18,0.28)]">
        <Image
          src="/images/branding/dk-logo.jpg"
          alt="DK Brand Logo"
          fill
          sizes="36px"
          className="object-cover"
          priority
        />
      </span>
      {showText && (
        <span className="font-display whitespace-nowrap text-xs font-bold tracking-tight text-[var(--foreground)] transition-colors duration-200 group-hover:text-[var(--primary)] xl:text-sm">
          DHANUSH KUMAR B
        </span>
      )}
    </span>
  );

  if (!href) return inner;
  return (
    <Link
      href={href}
      aria-label="Dhanush Kumar B — Portfolio Home"
      className="inline-flex rounded-md transition-transform duration-200 focus-visible:outline-none"
    >
      {inner}
    </Link>
  );
}
