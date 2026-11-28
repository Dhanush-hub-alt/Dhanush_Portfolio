import React from "react";

export function AgriCareIllustration() {
  return (
    <div className="relative overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--background)] p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
          Conceptual Diagram • AI & Multilingual Platform
        </span>
        <span className="font-mono-tech text-[10px] text-[var(--muted-foreground)]">
          10 Crops • 8 Languages
        </span>
      </div>

      <svg
        viewBox="0 0 420 190"
        className="h-auto w-full"
        role="img"
        aria-label="Conceptual architecture illustration for AgriCare AI showing crop image input, deep learning prediction, Grad-CAM visual attribution, severity estimation, and multilingual PDF report output"
      >
        <defs>
          <linearGradient id="agriCrimson" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#CE1212" />
            <stop offset="100%" stopColor="#810000" />
          </linearGradient>
        </defs>

        {/* Subtle grid */}
        <rect x="0" y="0" width="420" height="190" rx="8" fill="var(--surface)" />
        <path
          d="M0 48 H420 M0 96 H420 M0 144 H420 M105 0 V190 M210 0 V190 M315 0 V190"
          stroke="var(--border)"
          strokeOpacity="0.45"
          strokeWidth="1"
        />

        {/* Step 1: Leaf Input */}
        <rect
          x="18"
          y="46"
          width="82"
          height="96"
          rx="8"
          fill="var(--surface-elevated)"
          stroke="var(--border)"
        />
        <ellipse
          cx="59"
          cy="86"
          rx="18"
          ry="24"
          transform="rotate(-18 59 86)"
          fill="url(#agriCrimson)"
          fillOpacity="0.22"
          stroke="var(--primary)"
          strokeWidth="1.5"
        />
        <path d="M52 104 L67 68" stroke="var(--primary)" strokeWidth="1.4" />
        <text
          x="59"
          y="128"
          textAnchor="middle"
          fill="var(--foreground)"
          fontSize="10"
          fontWeight="600"
        >
          Crop Image
        </text>

        <path d="M104 94 H126" stroke="var(--primary)" strokeWidth="1.8" strokeDasharray="3 3" />

        {/* Step 2: Deep Learning + Grad-CAM */}
        <rect
          x="130"
          y="34"
          width="156"
          height="120"
          rx="10"
          fill="var(--surface-elevated)"
          stroke="var(--primary)"
          strokeWidth="1.5"
        />
        <text
          x="208"
          y="58"
          textAnchor="middle"
          fill="var(--accent)"
          fontSize="9"
          fontWeight="700"
        >
          FASTAPI + DEEP LEARNING
        </text>
        <circle cx="176" cy="94" r="22" fill="#CE1212" fillOpacity="0.24" />
        <circle cx="176" cy="94" r="11" fill="#CE1212" fillOpacity="0.65" />
        <text x="235" y="88" textAnchor="middle" fill="var(--foreground)" fontSize="10" fontWeight="600">
          Grad-CAM
        </text>
        <text x="235" y="102" textAnchor="middle" fill="var(--muted-foreground)" fontSize="8.5">
          Region Map
        </text>
        <rect
          x="148"
          y="126"
          width="120"
          height="18"
          rx="4"
          fill="var(--accent-soft)"
        />
        <text x="208" y="138" textAnchor="middle" fill="var(--accent)" fontSize="8.5" fontWeight="600">
          Severity Estimation
        </text>

        <path d="M290 94 H312" stroke="var(--primary)" strokeWidth="1.8" strokeDasharray="3 3" />

        {/* Step 3: Multilingual Report */}
        <rect
          x="316"
          y="46"
          width="86"
          height="96"
          rx="8"
          fill="var(--surface-elevated)"
          stroke="var(--border)"
        />
        <rect x="332" y="64" width="54" height="7" rx="2" fill="var(--primary)" />
        <rect x="332" y="78" width="44" height="5" rx="2" fill="var(--muted-foreground)" fillOpacity="0.45" />
        <rect x="332" y="89" width="50" height="5" rx="2" fill="var(--muted-foreground)" fillOpacity="0.45" />
        <rect x="332" y="100" width="38" height="5" rx="2" fill="var(--muted-foreground)" fillOpacity="0.45" />
        <text
          x="359"
          y="128"
          textAnchor="middle"
          fill="var(--foreground)"
          fontSize="10"
          fontWeight="600"
        >
          PDF & 8 Langs
        </text>
      </svg>
    </div>
  );
}

export function CarEmergencyIllustration() {
  return (
    <div className="relative overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--background)] p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
          Conceptual Diagram • 1 km Cascading Zones
        </span>
        <span className="font-mono-tech text-[10px] text-[var(--muted-foreground)]">
          Maps + Sensor Telemetry
        </span>
      </div>

      <svg
        viewBox="0 0 420 190"
        className="h-auto w-full"
        role="img"
        aria-label="Conceptual diagram of Car-to-Car Emergency Communication System relaying impact and fog alerts across successive 1 km road zones"
      >
        <rect x="0" y="0" width="420" height="190" rx="8" fill="var(--surface)" />
        {/* Road */}
        <rect x="16" y="108" width="388" height="36" rx="6" fill="var(--background-secondary)" stroke="var(--border)" />
        <path
          d="M28 126 H392"
          stroke="var(--muted-foreground)"
          strokeOpacity="0.5"
          strokeDasharray="10 8"
          strokeWidth="1.5"
        />

        {/* Zone Arcs */}
        <path
          d="M115 88 Q170 46 225 88"
          fill="none"
          stroke="#CE1212"
          strokeWidth="1.8"
          strokeDasharray="4 4"
        />
        <path
          d="M235 88 Q290 46 345 88"
          fill="none"
          stroke="#FF6868"
          strokeWidth="1.8"
          strokeDasharray="4 4"
        />

        {/* Vehicle 1 (Incident) */}
        <rect x="52" y="114" width="54" height="24" rx="5" fill="#CE1212" />
        <text x="79" y="129" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">
          ALERT 0km
        </text>
        <circle cx="79" cy="86" r="14" fill="#CE1212" fillOpacity="0.22" stroke="#CE1212" />
        <text x="79" y="89" textAnchor="middle" fill="var(--accent)" fontSize="8.5" fontWeight="700">
          IMPACT
        </text>

        {/* Vehicle 2 (Relay +1km) */}
        <rect
          x="192"
          y="114"
          width="54"
          height="24"
          rx="5"
          fill="var(--surface-elevated)"
          stroke="var(--primary)"
          strokeWidth="1.5"
        />
        <text x="219" y="129" textAnchor="middle" fill="var(--foreground)" fontSize="9" fontWeight="600">
          RELAY 1km
        </text>

        {/* Vehicle 3 (Approaching +2km) */}
        <rect
          x="326"
          y="114"
          width="54"
          height="24"
          rx="5"
          fill="var(--surface-elevated)"
          stroke="var(--border)"
          strokeWidth="1.5"
        />
        <text x="353" y="129" textAnchor="middle" fill="var(--foreground)" fontSize="9" fontWeight="600">
          WARN 2km
        </text>

        <text x="170" y="60" textAnchor="middle" fill="var(--accent)" fontSize="8.5" fontWeight="600">
          +1 km Cascade
        </text>
        <text x="292" y="60" textAnchor="middle" fill="var(--muted-foreground)" fontSize="8.5" fontWeight="600">
          +1 km Relay
        </text>
        <text x="210" y="168" textAnchor="middle" fill="var(--muted-foreground)" fontSize="9">
          Google Maps Integration • Fog Density • Impact Level • Driver Notifications
        </text>
      </svg>
    </div>
  );
}
