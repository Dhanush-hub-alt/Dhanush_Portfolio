import React from "react";

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Top-right soft Crimson radial aura */}
      <div
        className="ambient-drift-slow absolute -top-28 -right-24 h-[420px] w-[420px] rounded-full opacity-[0.11] blur-3xl sm:h-[520px] sm:w-[520px]"
        style={{ background: "radial-gradient(circle, #CE1212 0%, transparent 72%)" }}
      />

      {/* Bottom-left deep Burgundy radial glow */}
      <div
        className="absolute -bottom-32 -left-28 h-[380px] w-[380px] rounded-full opacity-[0.1] blur-3xl sm:h-[480px] sm:w-[480px]"
        style={{ background: "radial-gradient(circle, #810000 0%, transparent 72%)" }}
      />

      {/* Minimal geometric Crimson Noir architectural vector shapes */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-[0.065]"
        fill="none"
      >
        <circle
          cx="1240"
          cy="180"
          r="210"
          stroke="#CE1212"
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <circle cx="1240" cy="180" r="135" stroke="#810000" strokeWidth="1" />
        <path d="M-80 680 L420 180" stroke="#CE1212" strokeWidth="1" strokeDasharray="4 8" />
        <path d="M980 960 L1520 420" stroke="#810000" strokeWidth="1" />
        <rect
          x="110"
          y="540"
          width="140"
          height="140"
          rx="16"
          transform="rotate(24 110 540)"
          stroke="#CE1212"
          strokeWidth="1"
        />
        <circle cx="195" cy="210" r="3" fill="#CE1212" />
        <circle cx="1310" cy="720" r="3.5" fill="#CE1212" />
        <circle cx="720" cy="95" r="2.5" fill="#810000" />
      </svg>
    </div>
  );
}
