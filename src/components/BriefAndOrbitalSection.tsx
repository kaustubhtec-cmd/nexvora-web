"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import type { Project } from "@/lib/types";

interface BriefAndOrbitalSectionProps {
  projects: Project[];
  onQuickPrompt: (idea: string) => void;
}

export function BriefAndOrbitalSection({
  projects,
  onQuickPrompt,
}: BriefAndOrbitalSectionProps) {
  const [idea, setIdea] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!idea.trim()) return;
    onQuickPrompt(idea.trim());
    setIdea("");
  };

  return (
    <>
      {/* VIDEO 00:14–00:15: "Built for the brief. Tuned for the click." + 3D Curved Arch Strip */}
      <section className="relative py-24 lg:py-32 bg-[#F5F5F3] border-t border-black/[0.06] overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-[-0.02em] text-[#111216]"
          >
            Crafted for impact.
            <span className="block mt-1">
              <em className="italic font-normal">Engineered</em> for growth.
            </span>
          </motion.h2>

          {/* 3D Inward-Tilting Arch Gallery Strip */}
          <div className="mt-12 mb-12 flex items-center justify-center gap-3 sm:gap-4 overflow-x-auto py-4 px-2 [perspective:1100px]">
            {projects.map((p, idx) => {
              const mid = (projects.length - 1) / 2;
              const diff = idx - mid;
              return (
                <a
                  key={p.id}
                  href={p.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    transform: `rotateY(${diff * -14}deg) translateZ(${
                      Math.abs(diff) * -18
                    }px)`,
                  }}
                  className="group relative shrink-0 w-[180px] sm:w-[225px] aspect-[16/10] rounded-xl overflow-hidden bg-white border border-black/10 shadow-xl hover:scale-105 transition-transform duration-300"
                >
                  <img
                    src={p.thumbnail_url}
                    alt={p.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/80 to-transparent text-left">
                    <div className="text-[10px] font-semibold text-white truncate">
                      {p.name}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>

          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
            Share your brand goals — NEXVORA handles UI/UX architecture, motion
            systems, and production engineering from day one.
          </p>

          {/* Dark Pill Quick Brief Input (Exact Video 00:15 Dark Pill) */}
          <form
            onSubmit={handleSubmit}
            className="mt-8 max-w-md mx-auto flex items-center gap-2 p-1.5 pl-4 rounded-full bg-[#111216] text-white shadow-[0_20px_50px_-15px_rgba(0,0,0,0.45)]"
          >
            <Sparkles className="w-4 h-4 text-[#60A5FA] shrink-0" />
            <input
              type="text"
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="Tell us what website you want to build..."
              className="flex-1 bg-transparent text-xs sm:text-sm text-white placeholder:text-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Start Project Brief"
              className="w-9 h-9 rounded-full bg-white text-[#111216] flex items-center justify-center hover:bg-[#2563EB] hover:text-white transition-colors shrink-0"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </section>

      {/* VIDEO 00:16–00:17: Dark Matte Obsidian Orbital Speed & Metrics Stage */}
      <section className="relative py-28 lg:py-36 bg-[#090A0F] text-white overflow-hidden">
        {/* Central Glowing Cobalt Radial Core */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#2563EB]/30 blur-[120px]"
          aria-hidden="true"
        />

        {/* Rotating Orbital Ring of Website Tiles */}
        <div
          className="pointer-events-none hidden md:flex items-center justify-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px]"
          aria-hidden="true"
        >
          <div className="relative w-full h-full rounded-full border border-white/10 animate-orbit-slow">
            {projects.map((p, idx) => {
              const angle = (idx / Math.max(projects.length, 1)) * 360;
              return (
                <div
                  key={p.id}
                  style={{
                    transform: `rotate(${angle}deg) translate(250px) rotate(-${angle}deg)`,
                  }}
                  className="absolute left-1/2 top-1/2 -ml-[70px] -mt-[44px] w-[140px] h-[88px] rounded-xl overflow-hidden border border-white/20 shadow-2xl opacity-75"
                >
                  <img
                    src={p.thumbnail_url}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
              );
            })}
          </div>
          {/* Inner glowing blue orb */}
          <div className="absolute w-32 h-32 rounded-full bg-gradient-to-br from-[#60A5FA] to-[#1D4ED8] shadow-[0_0_80px_rgba(37,99,235,0.85)] opacity-90" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Editorial Speed Statement (Video 00:16–00:17) */}
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.15] tracking-[-0.025em]">
              <span className="text-[#60A5FA] font-semibold">Velocity</span>{" "}
              matters. Traditional agencies drag on for quarters — NEXVORA
              delivers production-ready websites in{" "}
              <span className="text-[#60A5FA] font-semibold">days</span>,
              aligning brand identity, motion, and performance.
            </h2>
          </div>

          <div className="lg:col-span-3" />

          {/* Right Minimalist Vertical Metrics (Video 00:16 right column) */}
          <div className="lg:col-span-3 flex lg:flex-col justify-between lg:items-end gap-8 text-left lg:text-right">
            <div>
              <div className="font-display text-4xl font-bold">
                1 <span className="text-sm font-normal text-slate-400">Week</span>
              </div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mt-1">
                Average Delivery
              </div>
            </div>
            <div>
              <div className="font-display text-4xl font-bold">
                {projects.length}+
              </div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mt-1">
                Live Flagships
              </div>
            </div>
            <div>
              <div className="font-display text-4xl font-bold text-[#60A5FA]">
                4.9
              </div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mt-1">
                Client Rating
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
