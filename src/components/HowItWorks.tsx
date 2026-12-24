"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { LayoutGrid, MessageSquareText, Cpu, Rocket, ArrowRight } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Choose a Website Style",
    description:
      "Browse our interactive demo marketplace or share your vision. Pick an architectural direction engineered for your industry.",
    icon: LayoutGrid,
    highlight: "10+ Industry Blueprints",
  },
  {
    number: "02",
    title: "Share Your Requirements",
    description:
      "Send us your logo, business goals, content, and target features via our project brief or direct WhatsApp concierge.",
    icon: MessageSquareText,
    highlight: "2-Hour Strategy Response",
  },
  {
    number: "03",
    title: "Design and Development",
    description:
      "We craft your custom responsive website with kinetic animations, clean code, SEO architecture, and live milestone previews.",
    icon: Cpu,
    highlight: "99/100 Performance Build",
  },
  {
    number: "04",
    title: "Launch Your Website",
    description:
      "We deploy to blazing-fast global edge hosting with custom domain, SSL security, analytics, and post-launch support.",
    icon: Rocket,
    highlight: "Live in 7–14 Days",
  },
];

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="relative py-24 lg:py-32 bg-[#0A0C10] text-white overflow-hidden">
      {/* Subtle architectural dark circuit grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.18) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Top Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/15">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#3B82F6]">
              // How It Works
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em]">
              Four Steps From Vision to Launch.
            </h2>
          </div>
          <p className="text-slate-400 text-sm sm:text-base max-w-md">
            Click any step to inspect our interactive blueprint — every phase is
            connected by a transparent, zero-friction engineering pipeline.
          </p>
        </div>

        {/* Video 00:13–00:18 Exact Stacked Fanning Cards + Right Step Rail */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* LEFT: Overlapping Stacked Electric-Blue Cards (exact motion motif from video) */}
          <div className="lg:col-span-6 relative h-[390px] sm:h-[420px] flex items-center justify-center">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === activeStep;
              const offset = idx - activeStep;
              const isPast = idx < activeStep;

              return (
                <motion.div
                  key={step.number}
                  onClick={() => setActiveStep(idx)}
                  animate={{
                    y: isActive ? 0 : isPast ? -26 * Math.abs(offset) : 22 * offset,
                    x: isActive ? 0 : offset * 14,
                    scale: isActive ? 1 : Math.max(0.86, 1 - Math.abs(offset) * 0.055),
                    rotate: isActive ? 0 : offset * 1.8,
                    opacity: isActive ? 1 : Math.max(0.35, 1 - Math.abs(offset) * 0.25),
                    zIndex: isActive ? 30 : 20 - Math.abs(offset),
                  }}
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  className={`absolute w-full max-w-[400px] rounded-3xl p-7 sm:p-8 cursor-pointer border shadow-2xl ${
                    isActive
                      ? "bg-[#0066FF] text-white border-blue-400/50 shadow-[0_32px_70px_-15px_rgba(0,102,255,0.55)]"
                      : "bg-[#111622] text-slate-300 border-white/12 hover:border-blue-500/40"
                  }`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-sm font-bold tracking-[0.2em] opacity-90">
                      {step.number}.
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-white/5 text-slate-400"
                      }`}
                    >
                      {step.highlight}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                    {step.title}
                  </h3>

                  {/* Large Architectural Wireframe Icon (Video 00:13–00:18 motif) */}
                  <div className="my-7 flex items-center justify-center">
                    <div
                      className={`w-20 h-20 rounded-2xl flex items-center justify-center border ${
                        isActive
                          ? "bg-white/10 border-white/30 text-white"
                          : "bg-white/5 border-white/10 text-slate-400"
                      }`}
                    >
                      <Icon className="w-10 h-10" strokeWidth={1.35} />
                    </div>
                  </div>

                  <p
                    className={`text-sm leading-relaxed ${
                      isActive ? "text-blue-50" : "text-slate-400"
                    }`}
                  >
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* RIGHT: Circuit-Connected Interactive Step Selector Rail */}
          <div className="lg:col-span-6 relative">
            {/* Vertical Circuit-Board Spine */}
            <div
              className="hidden sm:block absolute left-6 top-8 bottom-8 w-px bg-white/15"
              aria-hidden="true"
            />

            <div className="space-y-4">
              {STEPS.map((step, idx) => {
                const isActive = idx === activeStep;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`w-full text-left relative pl-4 sm:pl-16 pr-5 py-5 rounded-2xl border transition-all duration-300 flex items-center justify-between gap-4 ${
                      isActive
                        ? "bg-white/10 border-[#0066FF] shadow-[0_12px_30px_-10px_rgba(0,102,255,0.4)]"
                        : "bg-white/[0.03] border-white/10 hover:bg-white/[0.06]"
                    }`}
                  >
                    {/* Circuit Node Dot */}
                    <span
                      className={`hidden sm:flex items-center justify-center absolute left-[18px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border-2 transition-colors ${
                        isActive
                          ? "bg-[#0066FF] border-white scale-125"
                          : "bg-[#0A0C10] border-slate-500"
                      }`}
                    />

                    <div>
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`font-mono text-xs font-bold ${
                            isActive ? "text-[#3B82F6]" : "text-slate-500"
                          }`}
                        >
                          STEP {step.number}
                        </span>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                          · {step.highlight}
                        </span>
                      </div>
                      <div className="font-display text-lg sm:text-xl font-bold text-white mt-1">
                        {step.title}
                      </div>
                    </div>

                    <ArrowRight
                      className={`w-5 h-5 shrink-0 transition-transform ${
                        isActive
                          ? "text-[#3B82F6] translate-x-1"
                          : "text-slate-600"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
