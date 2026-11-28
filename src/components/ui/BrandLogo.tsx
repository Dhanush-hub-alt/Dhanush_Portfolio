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
    <span className={cn("inline-flex items-center gap-3 group py-1", className)}>
      <span className="nav-icon-shake-target relative inline-flex h-10 w-10 shrink-0 items-center justify-center bg-transparent transition-transform duration-300 group-hover:scale-105">
        <Image
          src="/images/branding/dk-logo-dark.png"
          alt="DK Brand Logo"
          fill
          sizes="40px"
          className="dk-logo-dark-only object-contain"
          priority
        />
        <Image
          src="/images/branding/dk-logo-light.png"
          alt="DK Brand Logo"
          fill
          sizes="40px"
          className="dk-logo-light-only object-contain"
          priority
        />
      </span>
      {showText && (
        <span className="font-display whitespace-nowrap text-sm font-bold tracking-tight text-[var(--foreground)] transition-colors duration-200 group-hover:text-[var(--primary)] xl:text-base">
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
      className="inline-flex items-center rounded-md focus-visible:outline-none"
    >
      {inner}
    </Link>
  );
}
