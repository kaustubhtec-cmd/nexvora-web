"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Megaphone,
  Sparkles,
  TrendingUp,
  Rocket,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import type { Project } from "@/lib/types";

interface DiagonalStackSectionProps {
  projects?: Project[];
  onRequestSimilar?: (project: Project) => void;
}

const AD_AND_BUILD_CARDS = [
  {
    id: "ad-01",
    step: "01",
    short: "Stand Out Online",
    title: "Stop Looking Like Everyone Else",
    tag: "NEXVORA AD · BRAND POWER",
    accent: "#2563EB",
    bg: "#111216",
    text: "#FFFFFF",
    icon: Megaphone,
    summary:
      "First impressions happen in 3 seconds. We build bold, unforgettable websites that instantly make your business look like a top global brand.",
    points: ["Zero generic templates", "Designed to grab instant attention"],
  },
  {
    id: "ad-02",
    step: "02",
    short: "How We Design",
    title: "Custom UI/UX & Wild Animations",
    tag: "HOW WE BUILD · CRAFT",
    accent: "#0EA5E9",
    bg: "#1E293B",
    text: "#FFFFFF",
    icon: Sparkles,
    summary:
      "From layout sketches to smooth 3D interactions, every button, color, and animation is custom-built to work flawlessly on mobile & desktop.",
    points: ["100% custom UI/UX design", "Smooth scroll & motion effects"],
  },
  {
    id: "ad-03",
    step: "03",
    short: "Built for Sales",
    title: "Turn Ad Clicks Into Customers",
    tag: "ADVERTISEMENT · GROWTH",
    accent: "#6366F1",
    bg: "#0F172A",
    text: "#FFFFFF",
    icon: TrendingUp,
    summary:
      "Running Instagram, Google, or Meta ads? Our websites load in under a second and guide visitors straight to your inquiry form or checkout.",
    points: ["High-converting ad landing pages", "SEO & cyber-security built in"],
  },
  {
    id: "ad-04",
    step: "04",
    short: "Launch in 1 Week",
    title: "Live in 7 Days — From ₹25,000",
    tag: "LAUNCH OFFER · NEXVORA",
    accent: "#10B981",
    bg: "#2563EB",
    text: "#FFFFFF",
    icon: Rocket,
    summary:
      "Get a complete, modern, mobile-ready website built and launched in just 1 week — starting at ₹25,000 ($157.58) with full support.",
    points: ["Fast 1-week delivery", "Free consultation & custom quote"],
  },
];

export function DiagonalStackSection(_props: DiagonalStackSectionProps) {
  const [activeIdx, setActiveIdx] = useState<number>(3);

  return (
    <section className="relative py-24 lg:py-32 bg-[#F5F5F3] border-t border-black/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center min-h-[520px]">
          {/* LEFT: NEXVORA Advertisement & How We Build Pitch */}
          <div className="lg:col-span-4 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2563EB]/10 border border-[#2563EB]/25 text-[11px] font-mono uppercase tracking-[0.18em] text-[#2563EB] font-semibold">
              <Megaphone className="w-3.5 h-3.5" />
              Why Choose NEXVORA Web
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.06] tracking-[-0.02em] text-[#111216]">
              How we build websites that{" "}
              <em className="italic text-[#2563EB]">grow your business.</em>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Need a website that actually brings customers? Explore how NEXVORA
              designs, animates, and launches high-converting websites starting
              at <strong className="text-[#111216]">₹25,000</strong> in just{" "}
              <strong className="text-[#111216]">1 week</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111216] text-white text-xs font-semibold hover:bg-[#2563EB] transition shadow-md"
              >
                Get Your Website
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-white border border-black/15 text-[#111216] text-xs font-semibold hover:border-[#2563EB] transition"
              >
                See Packages
              </a>
            </div>
          </div>

          {/* CENTER: Interactive 3D Advertisement & Build Card Stack */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[380px] [perspective:1200px]">
            <div className="relative w-full h-[350px] flex items-center justify-center">
              {AD_AND_BUILD_CARDS.map((card, idx) => {
                const Icon = card.icon;
                const isActive = idx === activeIdx;
                const centerOffset = idx - (AD_AND_BUILD_CARDS.length - 1) / 2;

                return (
                  <motion.div
                    key={card.id}
                    onClick={() => setActiveIdx(idx)}
                    animate={{
                      x: isActive ? 0 : centerOffset * 48,
                      y: isActive ? 0 : centerOffset * -34,
                      rotateY: isActive ? 0 : -30,
                      rotateX: isActive ? 0 : 8,
                      scale: isActive ? 1.05 : 0.88,
                      zIndex: isActive ? 40 : 10 + idx,
                      opacity: isActive ? 1 : 0.45,
                    }}
                    whileHover={{
                      scale: isActive ? 1.07 : 0.94,
                      y: isActive ? -4 : centerOffset * -34 - 12,
                    }}
                    transition={{ type: "spring", stiffness: 230, damping: 23 }}
                    style={{ backgroundColor: card.bg, color: card.text }}
                    className="absolute w-[285px] sm:w-[345px] rounded-3xl p-6 sm:p-7 border border-white/15 shadow-[0_28px_65px_-16px_rgba(0,0,0,0.42)] cursor-pointer flex flex-col justify-between min-h-[280px]"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div
                          style={{ backgroundColor: card.accent }}
                          className="w-11 h-11 rounded-2xl flex items-center justify-center text-white shadow-lg"
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/65">
                          {card.tag}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl font-bold leading-snug">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-xs sm:text-sm text-white/80 leading-relaxed">
                        {card.summary}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/15 space-y-1.5">
                      {card.points.map((pt) => (
                        <div
                          key={pt}
                          className="flex items-center gap-2 text-xs text-white/95"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Interactive Highlight Rail */}
          <div className="lg:col-span-3 flex flex-col lg:items-end space-y-3">
            {AD_AND_BUILD_CARDS.map((card, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`group inline-flex items-center gap-3 text-xs sm:text-sm font-mono transition-colors ${
                    active
                      ? "text-[#111216] font-bold"
                      : "text-slate-400 hover:text-[#111216]"
                  }`}
                >
                  <span>
                    {card.step} · {card.short}
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full transition-all ${
                      active
                        ? "bg-[#2563EB] scale-125"
                        : "bg-slate-300 group-hover:bg-slate-500"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
