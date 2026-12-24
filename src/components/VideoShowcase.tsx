"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Monitor, Smartphone, ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/types";

interface VideoShowcaseProps {
  projects: Project[];
  onRequestSimilar: (project: Project) => void;
}

export function VideoShowcase({ projects }: VideoShowcaseProps) {
  const featured = projects.slice(0, 6);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");

  if (featured.length === 0) return null;

  return (
    <section
      id="featured"
      className="relative py-24 lg:py-32 bg-white border-b border-slate-900/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Editorial Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 border-b border-slate-900/15">
          <div className="lg:col-span-4">
            <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#0066FF] font-semibold">
              // Featured Live Websites
            </span>
          </div>
          <div className="lg:col-span-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.03em] leading-[1.08] text-[#0A0C10] max-w-xl">
              Every project tells its own story of craft and performance.
            </h2>

            {/* Desktop / Mobile Preview Mode Switcher */}
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-slate-100 border border-slate-200 self-start shrink-0">
              <button
                type="button"
                onClick={() => setPreviewMode("desktop")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-all ${
                  previewMode === "desktop"
                    ? "bg-[#0A0C10] text-white"
                    : "text-slate-600 hover:text-[#0A0C10]"
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                Desktop
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode("mobile")}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-all ${
                  previewMode === "mobile"
                    ? "bg-[#0066FF] text-white"
                    : "text-slate-600 hover:text-[#0A0C10]"
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                Mobile
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Hover-Reveal Rows — Clicking Opens the Live Website Directly */}
        <div className="divide-y divide-slate-900/12">
          {featured.map((project, idx) => (
            <HoverRevealProjectRow
              key={project.id}
              project={project}
              index={idx}
              isHovered={hoveredId === project.id}
              previewMode={previewMode}
              onHoverStart={() => setHoveredId(project.id)}
              onHoverEnd={() => setHoveredId(null)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function HoverRevealProjectRow({
  project,
  index,
  isHovered,
  previewMode,
  onHoverStart,
  onHoverEnd,
}: {
  project: Project;
  index: number;
  isHovered: boolean;
  previewMode: "desktop" | "mobile";
  onHoverStart: () => void;
  onHoverEnd: () => void;
}) {
  const openSite = () => {
    window.open(project.live_url, "_blank", "noopener,noreferrer");
  };

  const tags = [
    "DEMO WEBSITE",
    project.category,
    project.metrics?.performance ? `${project.metrics.performance} SPEED` : "99/100 SPEED",
  ];

  return (
    <div
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onClick={openSite}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") openSite();
      }}
      className="group relative py-7 sm:py-8 px-2 sm:px-4 cursor-pointer transition-colors hover:bg-slate-50/90 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
    >
      {/* Left: Index + Project Name */}
      <div className="flex items-center gap-5 lg:w-[36%]">
        <span className="font-mono text-xs text-slate-400">0{index + 1}</span>
        <div>
          <h3 className="font-display text-2xl sm:text-[26px] font-bold tracking-[-0.02em] text-[#0A0C10] group-hover:text-[#0066FF] transition-colors">
            {project.name}
          </h3>
          <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 group-hover:text-[#0066FF] mt-0.5">
            {project.live_url.replace(/^https?:\/\//, "")}
            <ExternalLink className="w-3 h-3" />
          </span>
        </div>
      </div>

      {/* Floating Tilted Live Hover-Reveal Website Preview Card */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotate: -6, y: 12 }}
            animate={{ opacity: 1, scale: 1, rotate: -3, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, rotate: -6 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className={`hidden lg:block pointer-events-none absolute left-[34%] top-1/2 -translate-y-1/2 z-30 rounded-2xl overflow-hidden bg-white border-2 border-[#0A0C10] shadow-[0_28px_60px_-14px_rgba(10,12,16,0.42)] ${
              previewMode === "mobile" ? "w-[130px] h-[220px]" : "w-[300px] h-[190px]"
            }`}
          >
            <img
              src={project.thumbnail_url}
              alt={project.name}
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute bottom-2 right-2 px-2.5 py-0.5 rounded-full bg-[#0066FF] text-white text-[9px] font-mono uppercase tracking-wider flex items-center gap-1">
              Click to Open ↗
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Center: Capability Pills */}
      <div className="flex flex-wrap items-center gap-2 lg:w-[46%] lg:justify-end">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 rounded-full border border-slate-200 bg-white text-[10px] font-mono uppercase tracking-[0.14em] text-slate-500 group-hover:border-[#0066FF]/40 group-hover:text-[#0A0C10] transition-colors"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Right: Circular Arrow Trigger */}
      <div className="flex items-center justify-end lg:w-[8%]">
        <span className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-[#0A0C10] group-hover:bg-[#0066FF] group-hover:border-[#0066FF] group-hover:text-white transition-all duration-300">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
    </div>
  );
}
