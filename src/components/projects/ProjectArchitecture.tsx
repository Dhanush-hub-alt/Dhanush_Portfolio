"use client";

import { AlertTriangle, CheckCircle2, Radio, RotateCcw, ShieldAlert } from "lucide-react";
import { useState } from "react";
import { Badge, Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";
import type { ArchitectureNode } from "@/types/portfolio";

export function InteractiveArchitecture({
  nodes,
  disclaimer,
}: {
  nodes: ArchitectureNode[];
  disclaimer: string;
}) {
  const [selectedId, setSelectedId] = useState(nodes[0]?.id ?? "");
  const activeNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  return (
    <div className="surface-card rounded-xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
        <div>
          <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Interactive Conceptual Architecture
          </p>
          <p className="mt-1 text-xs text-[var(--muted-foreground)]">{disclaimer}</p>
        </div>
        <Badge tone="crimson">Click node to inspect</Badge>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {nodes.map((node, index) => {
          const active = node.id === activeNode?.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              aria-pressed={active}
              className={cn(
                "rounded-lg border p-3.5 text-left transition-all cursor-pointer",
                active
                  ? "border-[var(--primary)] bg-[var(--accent-soft)] shadow-[var(--shadow-sm)]"
                  : "border-[var(--border)] bg-[var(--surface-elevated)] hover:border-[var(--primary)]/50"
              )}
            >
              <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent)]">
                0{index + 1} • {node.layer}
              </p>
              <p className="mt-1 font-display text-sm font-semibold text-[var(--foreground)]">
                {node.label}
              </p>
            </button>
          );
        })}
      </div>

      {activeNode && (
        <div className="mt-4 rounded-lg border border-[var(--border)] bg-[var(--background-secondary)] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base font-semibold text-[var(--foreground)]">
              {activeNode.label}
            </h3>
            <span className="font-mono-tech text-[11px] text-[var(--accent)]">
              {activeNode.layer}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
            {activeNode.summary}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {activeNode.technologies.map((tech) => (
              <Badge key={tech} tone="neutral">
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const AGRICARE_STEPS = [
  {
    id: "crop-image",
    title: "Crop Image",
    subtitle: "Input Capture",
    detail:
      "An authenticated user uploads a crop image through the multilingual React interface (localized across 8 Indian languages) for one of 10 supported crops.",
  },
  {
    id: "ai-prediction",
    title: "AI Prediction",
    subtitle: "Deep Learning Inference",
    detail:
      "The FastAPI backend routes the image to the deep learning classification pipeline to identify candidate crop diseases.",
  },
  {
    id: "grad-cam",
    title: "Grad-CAM Visualization",
    subtitle: "Visual Attribution",
    detail:
      "Grad-CAM highlights spatial regions of the image that influenced the neural network output. Important: Grad-CAM explains model focus areas and does not independently guarantee localization or severity accuracy.",
  },
  {
    id: "severity",
    title: "Severity Estimation",
    subtitle: "Condition Context",
    detail:
      "An estimated severity assessment is paired with disease reference context from the built-in disease dictionary.",
  },
  {
    id: "report",
    title: "Report",
    subtitle: "History & PDF Export",
    detail:
      "The result is saved in prediction history and can be exported as a downloadable PDF report.",
  },
] as const;

export function AgriCareWorkflowSim() {
  const [stepIdx, setStepIdx] = useState(0);
  const current = AGRICARE_STEPS[stepIdx] ?? AGRICARE_STEPS[0];

  return (
    <div className="surface-card rounded-xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
        <div>
          <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Conceptual AI Workflow Explorer
          </p>
          <p className="mt-1 text-xs text-[var(--muted-foreground)]">
            Conceptual workflow derived from resume specifications — not independently verified
            implementation documentation.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setStepIdx((prev) => (prev + 1) % AGRICARE_STEPS.length)}
        >
          Next Stage →
        </Button>
      </div>

      <div className="mt-5 grid gap-2 sm:grid-cols-5">
        {AGRICARE_STEPS.map((step, idx) => {
          const active = idx === stepIdx;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setStepIdx(idx)}
              aria-pressed={active}
              className={cn(
                "rounded-lg border p-3 text-left transition-all cursor-pointer",
                active
                  ? "border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]"
                  : "border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--foreground)] hover:border-[var(--primary)]/50"
              )}
            >
              <p
                className={cn(
                  "font-mono-tech text-[10px]",
                  active ? "text-white/85" : "text-[var(--accent)]"
                )}
              >
                Step 0{idx + 1}
              </p>
              <p className="mt-0.5 font-display text-xs font-semibold sm:text-sm">
                {step.title}
              </p>
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-lg border border-[var(--border)] bg-[var(--background-secondary)] p-4">
        <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--accent)]">
          {current.subtitle}
        </p>
        <h3 className="mt-1 font-display text-lg font-semibold text-[var(--foreground)]">
          {current.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted-foreground)]">
          {current.detail}
        </p>
      </div>
    </div>
  );
}

type AlertMode = "idle" | "accident" | "fog";

export function CarPileupAlertSim() {
  const [mode, setMode] = useState<AlertMode>("idle");
  const [activeZone, setActiveZone] = useState<number>(0);

  const triggerAlert = (nextMode: Exclude<AlertMode, "idle">) => {
    setMode(nextMode);
    setActiveZone(1);
  };

  const advanceCascade = () => {
    if (mode === "idle") return;
    setActiveZone((prev) => (prev < 3 ? prev + 1 : 3));
  };

  const reset = () => {
    setMode("idle");
    setActiveZone(0);
  };

  const vehicles = [
    {
      zone: 1,
      name: "Vehicle A (Origin)",
      distance: "0 km Zone",
      idleText: "Hardware telemetry nominal — monitoring impact & fog conditions.",
      accidentText: "Impact sensor triggered! Broadcasting location, impact level, and Maps pin.",
      fogText: "High fog density detected! Broadcasting reduced-visibility warning to Zone +1 km.",
    },
    {
      zone: 2,
      name: "Vehicle B (Relay)",
      distance: "+1 km Zone",
      idleText: "Standby — listening for upstream Node.js alert broadcasts.",
      accidentText: "Driver alert received! Relaying pileup hazard notice to trailing +2 km zone.",
      fogText: "High-fog driver notification active! Cascading alert forwarded to +2 km zone.",
    },
    {
      zone: 3,
      name: "Vehicle C (Approaching)",
      distance: "+2 km Zone",
      idleText: "Clear road status — no upstream hazards reported.",
      accidentText: "Early warning displayed on driver dashboard with Google Maps incident marker.",
      fogText: "Advance fog advisory displayed before entering low-visibility corridor.",
    },
  ];

  return (
    <div className="surface-card rounded-xl p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border)] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              Illustrative 1 km Cascading Alert Simulation
            </p>
            <Badge tone="crimson">Conceptual Demo Only</Badge>
          </div>
          <p className="mt-1 text-xs text-[var(--muted-foreground)]">
            Illustrative demonstration of the 3-vehicle cascading zone concept — not a live or
            certified road safety system.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant="primary" size="sm" onClick={() => triggerAlert("accident")}>
            <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Simulate Accident Alert</span>
          </Button>
          <Button variant="secondary" size="sm" onClick={() => triggerAlert("fog")}>
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Simulate High Fog</span>
          </Button>
          {mode !== "idle" && activeZone < 3 && (
            <Button variant="outline" size="sm" onClick={advanceCascade}>
              <Radio className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Relay Next 1 km Zone →</span>
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={reset}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </Button>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {vehicles.map((vehicle) => {
          const triggered = mode !== "idle" && activeZone >= vehicle.zone;
          const message =
            !triggered
              ? vehicle.idleText
              : mode === "accident"
                ? vehicle.accidentText
                : vehicle.fogText;

          return (
            <div
              key={vehicle.zone}
              className={cn(
                "rounded-lg border p-4 transition-all",
                triggered
                  ? "border-[var(--primary)] bg-[var(--accent-soft)] shadow-[var(--shadow-sm)]"
                  : "border-[var(--border)] bg-[var(--surface-elevated)]"
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] font-semibold text-[var(--accent)]">
                  {vehicle.distance}
                </span>
                {triggered ? (
                  <Badge tone="crimson">ALERT ACTIVE</Badge>
                ) : (
                  <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-[var(--muted-foreground)]">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    Nominal
                  </span>
                )}
              </div>
              <h3 className="mt-2 font-display text-base font-semibold text-[var(--foreground)]">
                {vehicle.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted-foreground)]">
                {message}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
