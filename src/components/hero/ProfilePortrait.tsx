import Image from "next/image";
import { PROFILE } from "@/config/portfolio";
import { cn } from "@/lib/utils/cn";

interface ProfilePortraitProps {
  priority?: boolean;
  variant?: "hero" | "about";
  shape?: "card" | "circle";
  className?: string;
}

export function ProfilePortrait({
  priority = false,
  variant = "hero",
  shape = "card",
  className,
}: ProfilePortraitProps) {
  if (shape === "circle") {
    return (
      <div
        className={cn(
          "group relative mx-auto w-full max-w-[210px] sm:max-w-[240px] md:max-w-[270px] lg:max-w-[300px]",
          className
        )}
      >
        <div
          aria-hidden="true"
          className="absolute -inset-2 rounded-full border border-[var(--primary)]/40 opacity-60 transition-all duration-300 group-hover:scale-105 group-hover:border-[var(--primary)] group-hover:opacity-100 group-hover:shadow-[0_0_28px_rgba(206,18,18,0.28)]"
        />
        <div className="relative aspect-square w-full overflow-hidden rounded-full border-2 border-[var(--border)] bg-[#FFFFFF] shadow-[var(--shadow-lg)] transition-all duration-300 group-hover:border-[var(--primary)]">
          <Image
            src={PROFILE.profilePhotoPath}
            alt="Formal portrait photograph of Dhanush Kumar B"
            fill
            priority={priority}
            sizes="(max-width: 640px) 210px, (max-width: 1024px) 270px, 300px"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "group relative mx-auto w-full",
        variant === "about"
          ? "max-w-[220px] sm:max-w-[250px] md:max-w-[280px] lg:max-w-[330px]"
          : "max-w-[230px] sm:max-w-[260px] md:max-w-[290px] lg:max-w-[340px]",
        className
      )}
    >
      {/* Offset Crimson Noir architectural backplate */}
      <div
        aria-hidden="true"
        className="absolute -right-2.5 -bottom-2.5 h-full w-full rounded-xl border border-[var(--primary)]/55 bg-[var(--gradient-midnight)] opacity-85 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
      />
      <div
        aria-hidden="true"
        className="absolute -top-2.5 -left-2.5 h-16 w-16 rounded-tl-xl border-t-2 border-l-2 border-[var(--primary)] transition-all duration-300 group-hover:h-20 group-hover:w-20"
      />

      {/* Editorial Frame */}
      <figure className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-2 shadow-[var(--shadow-lg)] transition-all duration-300 group-hover:border-[var(--primary)]/70 group-hover:shadow-[0_20px_48px_rgba(206,18,18,0.18)] sm:p-2.5">
        <div className="relative aspect-[4/4.1] w-full overflow-hidden rounded-lg bg-[#FFFFFF]">
          <Image
            src={PROFILE.profilePhotoPath}
            alt="Formal portrait photograph of Dhanush Kumar B"
            fill
            priority={priority}
            sizes="(max-width: 640px) 230px, (max-width: 1024px) 290px, 340px"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.035]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/20 via-black/5 to-transparent"
          />
        </div>

        <figcaption className="mt-2 flex items-center justify-between gap-2 px-1 py-0.5">
          <div>
            <p className="font-display text-xs font-semibold text-[var(--foreground)] sm:text-sm">
              {PROFILE.fullName}
            </p>
            <p className="font-mono-tech text-[10px] text-[var(--muted-foreground)] sm:text-[11px]">
              {variant === "hero" ? "B.E. CSE • 2023–2027" : PROFILE.institution}
            </p>
          </div>
          <span className="rounded border border-[var(--primary)]/40 bg-[var(--accent-soft)] px-2 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[var(--accent)]">
            DK // 01
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
