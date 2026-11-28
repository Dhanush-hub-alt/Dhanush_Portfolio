"use client";

import { Download, ExternalLink, FileText, Maximize2, Minimize2 } from "lucide-react";
import { useState } from "react";
import { Badge, Button, ButtonLink } from "@/components/ui/Button";
import { PROFILE } from "@/config/portfolio";
import { cn } from "@/lib/utils/cn";

export function ResumeViewer() {
  const [fullscreen, setFullscreen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="surface-card flex flex-wrap items-center justify-between gap-4 rounded-xl p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--accent-soft)] text-[var(--accent)]">
            <FileText className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-base font-semibold text-[var(--foreground)]">
                DHANUSH KUMAR B Main Resume.pdf
              </h2>
              <Badge tone="crimson">Original Unmodified PDF</Badge>
            </div>
            <p className="text-xs text-[var(--muted-foreground)]">
              Preserved byte-for-byte with original embedded links intact.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <ButtonLink
            href={PROFILE.resumePath}
            download={PROFILE.resumeFileName}
            variant="primary"
            size="sm"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download Resume</span>
          </ButtonLink>

          <ButtonLink href={PROFILE.resumePath} external variant="outline" size="sm">
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open PDF in New Tab</span>
          </ButtonLink>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setFullscreen((prev) => !prev)}
            aria-pressed={fullscreen}
          >
            {fullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Exit Fullscreen</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Fullscreen Preview</span>
              </>
            )}
          </Button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] shadow-[var(--shadow-md)]",
          fullscreen ? "fixed inset-3 z-50 flex flex-col bg-[var(--background)]" : ""
        )}
      >
        {fullscreen && (
          <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-4 py-2.5">
            <span className="font-mono-tech text-xs font-semibold text-[var(--foreground)]">
              Original Resume Preview
            </span>
            <Button type="button" variant="outline" size="sm" onClick={() => setFullscreen(false)}>
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Close Fullscreen</span>
            </Button>
          </div>
        )}

        <iframe
          src={`${PROFILE.resumePath}#view=FitH`}
          title="Dhanush Kumar B Original Resume PDF"
          className={cn("w-full border-0 bg-white", fullscreen ? "flex-1" : "h-[72vh] min-h-[540px]")}
        />
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-xs text-[var(--muted-foreground)]">
          <span>
            If your browser or mobile viewer does not render inline PDFs, download or open the
            original document directly.
          </span>
          <div className="flex flex-wrap gap-2">
            <ButtonLink
              href={PROFILE.resumePath}
              download={PROFILE.resumeFileName}
              variant="primary"
              size="sm"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Original PDF</span>
            </ButtonLink>
            <ButtonLink href={PROFILE.resumePath} external variant="outline" size="sm">
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open in New Tab</span>
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}
