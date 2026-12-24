"use client";

import React from "react";

interface NexvoraLogoProps {
  compact?: boolean;
  className?: string;
}

export function NexvoraLogo({ compact = false, className = "" }: NexvoraLogoProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Futuristic geometric circuit-inspired N emblem */}
      <div className="relative flex items-center justify-center w-10 h-10">
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10"
          aria-hidden="true"
        >
          {/* Subtle outer circuit trace pins */}
          <path
            d="M4 12H10L13 15M44 36H38L35 33M38 6H42V10"
            stroke="#0A0C10"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.45"
          />
          <circle cx="4" cy="12" r="1.75" fill="#0066FF" />
          <circle cx="44" cy="36" r="1.75" fill="#0A0C10" />
          {/* Orbital dynamic ring inspired by brand mark */}
          <ellipse
            cx="24"
            cy="24"
            rx="19"
            ry="10.5"
            transform="rotate(-24 24 24)"
            stroke="#0A0C10"
            strokeWidth="1.75"
          />
          {/* Geometric N */}
          <path
            d="M14 33V15L29.5 33V15"
            stroke="#0A0C10"
            strokeWidth="3.6"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          {/* Electric blue circuit diagonal accent */}
          <path
            d="M16.5 17.5L27 29.8"
            stroke="#0066FF"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Top-right 4-point spark */}
          <path
            d="M39 7L40.2 10.8L44 12L40.2 13.2L39 17L37.8 13.2L34 12L37.8 10.8L39 7Z"
            fill="#0A0C10"
          />
        </svg>
      </div>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-display font-bold tracking-[0.06em] text-[19px] text-[#0A0C10]">
            NE<span className="text-[#0066FF]">X</span>VORA
            <span className="font-medium text-[#4B5563]">.Web</span>
          </span>
          <span className="text-[9px] font-mono uppercase tracking-[0.26em] text-[#64748B] mt-0.5">
            Build Beyond Digital
          </span>
        </div>
      )}
    </div>
  );
}
