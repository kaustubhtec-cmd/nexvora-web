"use client";

import React from "react";

export function CircuitSectionDivider({ label }: { label?: string }) {
  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 py-4 flex items-center justify-center pointer-events-none select-none">
      <svg
        viewBox="0 0 1200 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-10"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* Left trace */}
        <path
          d="M0 20 H340 L360 8 H470"
          stroke="#0A0C10"
          strokeOpacity="0.16"
          strokeWidth="1.2"
        />
        <path
          d="M0 20 H340 L360 8 H470"
          stroke="#0066FF"
          strokeOpacity="0.55"
          strokeWidth="1.4"
          className="animate-circuit-flow"
        />
        <circle cx="340" cy="20" r="2.5" fill="#0A0C10" fillOpacity="0.3" />
        <circle cx="470" cy="8" r="3" fill="#0066FF" />

        {/* Right trace */}
        <path
          d="M1200 20 H860 L840 32 H730"
          stroke="#0A0C10"
          strokeOpacity="0.16"
          strokeWidth="1.2"
        />
        <path
          d="M1200 20 H860 L840 32 H730"
          stroke="#0066FF"
          strokeOpacity="0.55"
          strokeWidth="1.4"
          className="animate-circuit-flow"
        />
        <circle cx="860" cy="20" r="2.5" fill="#0A0C10" fillOpacity="0.3" />
        <circle cx="730" cy="32" r="3" fill="#0066FF" />
      </svg>

      {label && (
        <span className="absolute px-3.5 py-1 rounded-full bg-white border border-slate-200 text-[10px] font-mono uppercase tracking-[0.22em] text-slate-500 shadow-xs">
          {label}
        </span>
      )}
    </div>
  );
}

export function CornerCircuitTraces() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Top-left circuit board trace */}
      <svg
        viewBox="0 0 360 220"
        fill="none"
        className="absolute top-0 left-0 w-[260px] md:w-[340px] opacity-[0.22]"
      >
        <path
          d="M0 40 H90 L130 80 H230"
          stroke="#0A0C10"
          strokeWidth="1.4"
        />
        <path
          d="M0 78 H64 L104 118 H180"
          stroke="#0A0C10"
          strokeWidth="1.2"
        />
        <path
          d="M0 18 H145 L175 48 H280"
          stroke="#0066FF"
          strokeWidth="1.3"
          className="animate-circuit-flow"
        />
        <circle cx="230" cy="80" r="3.5" fill="#0A0C10" />
        <circle cx="180" cy="118" r="3.5" stroke="#0A0C10" strokeWidth="1.5" fill="#FFFFFF" />
        <circle cx="280" cy="48" r="3.5" fill="#0066FF" />
      </svg>

      {/* Bottom-right circuit board trace */}
      <svg
        viewBox="0 0 360 220"
        fill="none"
        className="absolute bottom-0 right-0 w-[260px] md:w-[340px] opacity-[0.22] rotate-180"
      >
        <path
          d="M0 40 H90 L130 80 H230"
          stroke="#0A0C10"
          strokeWidth="1.4"
        />
        <path
          d="M0 78 H64 L104 118 H180"
          stroke="#0A0C10"
          strokeWidth="1.2"
        />
        <path
          d="M0 18 H145 L175 48 H280"
          stroke="#0066FF"
          strokeWidth="1.3"
          className="animate-circuit-flow"
        />
        <circle cx="230" cy="80" r="3.5" fill="#0A0C10" />
        <circle cx="180" cy="118" r="3.5" stroke="#0A0C10" strokeWidth="1.5" fill="#FFFFFF" />
        <circle cx="280" cy="48" r="3.5" fill="#0066FF" />
      </svg>
    </div>
  );
}
