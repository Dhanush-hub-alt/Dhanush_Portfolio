import Image from "next/image";
import { PROFILE } from "@/config/portfolio";
import { cn } from "@/lib/utils/cn";

interface ProfilePortraitProps {
  priority?: boolean;
  variant?: "hero" | "about";
  className?: string;
}

export function ProfilePortrait({
  priority = false,
  variant = "hero",
  className,
}: ProfilePortraitProps) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full",
        variant === "about"
          ? "max-w-[220px] sm:max-w-[250px] md:max-w-[280px] lg:max-w-[330px]"
          : "max-w-[230px] sm:max-w-[260px] md:max-w-[290px] lg:max-w-[340px]",
        className
      )}
    >
      {/* Offset Crimson Noir architectural backplate */}
      <div
        aria-hidden="true"
        className="absolute -right-2.5 -bottom-2.5 h-full w-full rounded-xl border border-[var(--primary)]/55 bg-[var(--gradient-midnight)] opacity-85"
      />
      <div
        aria-hidden="true"
        className="absolute -top-2.5 -left-2.5 h-16 w-16 rounded-tl-xl border-t-2 border-l-2 border-[var(--primary)]"
      />

      {/* Editorial Frame */}
      <figure className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] p-2 shadow-[var(--shadow-lg)] sm:p-2.5">
        <div className="relative aspect-[4/4.1] w-full overflow-hidden rounded-lg bg-[#FFFFFF]">
          <Image
            src={PROFILE.profilePhotoPath}
            alt="Formal portrait photograph of Dhanush Kumar B"
            fill
            priority={priority}
            sizes="(max-width: 640px) 230px, (max-width: 1024px) 290px, 340px"
            className="object-cover object-top"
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
