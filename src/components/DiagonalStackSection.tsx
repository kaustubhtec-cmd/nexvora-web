"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MessageSquareText,
  PenTool,
  Code2,
  Rocket,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import type { Project } from "@/lib/types";

interface DiagonalStackSectionProps {
  projects?: Project[];
  onRequestSimilar?: (project: Project) => void;
}

const PROCESS_CARDS = [
  {
    id: "step-01",
    step: "01",
    short: "Share Your Idea",
    title: "Share Your Vision",
    tag: "DAY 1 · STRATEGY",
    accent: "#2563EB",
    bg: "#111216",
    text: "#FFFFFF",
    icon: MessageSquareText,
    summary:
      "Tell us about your business, goals, and favorite styles. We map out the exact pages and structure you need.",
    points: ["Free consultation & quote", "Clear page & feature plan"],
  },
  {
    id: "step-02",
    step: "02",
    short: "UI/UX Design",
    title: "Custom UI/UX Design",
    tag: "DAY 2–3 · DESIGN",
    accent: "#0EA5E9",
    bg: "#1E293B",
    text: "#FFFFFF",
    icon: PenTool,
    summary:
      "We craft bold, modern layouts, typography, colors, and smooth interactive animations tailored to your brand.",
    points: ["100% custom visual identity", "Mobile & desktop perfection"],
  },
  {
    id: "step-03",
    step: "03",
    short: "Custom Code",
    title: "Fast Custom Development",
    tag: "DAY 4–6 · ENGINEERING",
    accent: "#6366F1",
    bg: "#0F172A",
    text: "#FFFFFF",
    icon: Code2,
    summary:
      "We build your website with clean, high-speed code, SEO optimization, and cyber-security best practices.",
    points: ["Sub-second load speeds", "Built-in security & SEO"],
  },
  {
    id: "step-04",
    step: "04",
    short: "Go Live",
    title: "Launch in 1 Week",
    tag: "DAY 7 · LAUNCH",
    accent: "#10B981",
    bg: "#2563EB",
    text: "#FFFFFF",
    icon: Rocket,
    summary:
      "We deploy your website live on global cloud hosting, test every screen, and hand over full control.",
    points: ["Live global deployment", "Post-launch support included"],
  },
];

export function DiagonalStackSection(_props: DiagonalStackSectionProps) {
  const [activeIdx, setActiveIdx] = useState<number>(3);

  return (
    <section className="relative py-24 lg:py-32 bg-[#F5F5F3] border-t border-black/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center min-h-[520px]">
          {/* LEFT: Clear Simple Editorial Copy */}
          <div className="lg:col-span-4 space-y-6">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-400">
              <div>01 · HOW WE WORK</div>
              <div className="text-slate-600 mt-0.5">LAUNCH TIME: 1 WEEK</div>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.06] tracking-[-0.02em] text-[#111216]">
              From your idea to a live website in{" "}
              <em className="italic text-[#2563EB]">four simple steps.</em>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              No confusing jargon or months of waiting. Click any step on the
              right or tap a card in the 3D stack to see how we launch your
              website.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111216] text-white text-xs font-semibold hover:bg-[#2563EB] transition shadow-md"
            >
              Start Step 01 Now
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* CENTER: Interactive 3D Diagonal Blueprint Card Stack */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[380px] [perspective:1200px]">
            <div className="relative w-full h-[350px] flex items-center justify-center">
              {PROCESS_CARDS.map((card, idx) => {
                const Icon = card.icon;
                const isActive = idx === activeIdx;
                const centerOffset = idx - (PROCESS_CARDS.length - 1) / 2;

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
                    className="absolute w-[285px] sm:w-[340px] rounded-3xl p-6 sm:p-7 border border-white/15 shadow-[0_28px_65px_-16px_rgba(0,0,0,0.42)] cursor-pointer flex flex-col justify-between min-h-[275px]"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div
                          style={{ backgroundColor: card.accent }}
                          className="w-11 h-11 rounded-2xl flex items-center justify-center text-white shadow-lg"
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/60">
                          {card.tag}
                        </span>
                      </div>

                      <div className="font-mono text-xs text-blue-300 font-bold">
                        STEP {card.step}
                      </div>
                      <h3 className="font-display text-2xl font-bold mt-1">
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
                          className="flex items-center gap-2 text-xs text-white/90"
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

          {/* RIGHT: Vertical Step Selector Rail */}
          <div className="lg:col-span-3 flex flex-col lg:items-end space-y-3">
            {PROCESS_CARDS.map((card, idx) => {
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
