"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/utils/cn";
import type { ThemePreference } from "@/types/portfolio";

interface ThemeSwitcherProps {
  className?: string;
}

export function ThemeSwitcher({ className }: ThemeSwitcherProps) {
  const { resolvedTheme, setPreference } = useTheme();
  const nextTheme: ThemePreference = resolvedTheme === "dark" ? "light" : "dark";
  const Icon = resolvedTheme === "dark" ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={() => setPreference(nextTheme)}
      aria-label={`Switch to ${nextTheme} theme`}
      title={`Switch to ${nextTheme} theme`}
      className={cn(
        "group relative inline-flex h-10 w-10 items-center justify-center rounded-full border-0 bg-transparent text-[var(--foreground)] transition-all duration-300 hover:scale-110 hover:bg-[var(--accent-soft)] hover:text-[var(--primary)] cursor-pointer",
        className
      )}
    >
      <Icon
        className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12"
        aria-hidden="true"
      />
    </button>
  );
}
