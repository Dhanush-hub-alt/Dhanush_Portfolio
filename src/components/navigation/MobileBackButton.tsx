"use client";

import { ArrowLeft } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { Container } from "@/components/ui/Section";

export function MobileBackButton() {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === "/") return null;

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <div className="pt-3 lg:hidden">
      <Container>
        <button
          type="button"
          onClick={handleBack}
          aria-label="Go back to previous page"
          className="group inline-flex h-9 items-center gap-1.5 border-0 bg-transparent px-0 text-sm font-medium text-[var(--muted-foreground)] transition-colors hover:text-[var(--primary)] cursor-pointer"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
            aria-hidden="true"
          />
          <span>Back</span>
        </button>
      </Container>
    </div>
  );
}
