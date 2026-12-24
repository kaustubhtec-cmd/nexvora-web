"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Monitor,
  Smartphone,
  Sparkles,
} from "lucide-react";
import type { Project } from "@/lib/types";

interface DemoShowcaseProps {
  projects: Project[];
  onRequestSimilar: (project: Project) => void;
}

export function DemoShowcase({ projects, onRequestSimilar }: DemoShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return unique;
  }, [projects]);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <section id="demos" className="relative py-24 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#0066FF] mb-3">
              <span className="w-6 h-[1.5px] bg-[#0066FF]" />
              Live Websites Built by NEXVORA
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#0A0C10]">
              Explore Our Live Website Demos
            </h2>
            <p className="mt-3 text-slate-600 text-base sm:text-lg">
              Click any website container to open the live deployed site
              directly, toggle desktop/mobile views, or request a similar custom
              build.
            </p>
          </div>
          <div className="text-xs font-mono uppercase tracking-[0.18em] text-slate-400">
            Showing <span className="text-[#0A0C10] font-semibold">{filtered.length}</span>{" "}
            Live {filtered.length === 1 ? "Website" : "Websites"}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-4 mb-10"
          role="tablist"
          aria-label="Website demo categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "All"}
            onClick={() => setSelectedCategory("All")}
            className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 border ${
              selectedCategory === "All"
                ? "bg-[#0A0C10] text-white border-[#0A0C10] shadow-md"
                : "bg-white text-slate-600 border-slate-200 hover:border-[#0066FF] hover:text-[#0066FF]"
            }`}
          >
            All Websites ({projects.length})
          </button>
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 border ${
                  active
                    ? "bg-[#0066FF] text-white border-[#0066FF] shadow-[0_8px_20px_-6px_rgba(0,102,255,0.5)]"
                    : "bg-white text-slate-600 border-slate-200 hover:border-[#0066FF] hover:text-[#0066FF]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Project Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <DemoCard
                key={project.id}
                project={project}
                index={idx}
                onRequestSimilar={() => onRequestSimilar(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function DemoCard({
  project,
  index,
  onRequestSimilar,
}: {
  project: Project;
  index: number;
  onRequestSimilar: () => void;
}) {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

  const openLiveWebsite = () => {
    window.open(project.live_url, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
      className="group glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col"
    >
      {/* Top Interactive Mockup Viewport */}
      <div className="relative bg-gradient-to-br from-slate-50 via-white to-slate-100 p-4 border-b border-slate-200/70">
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[10px] font-mono uppercase tracking-wider text-slate-600">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: project.accent_color || "#0066FF" }}
            />
            0{index + 1} · {project.category}
          </span>

          <div className="inline-flex items-center gap-1 bg-white border border-slate-200 rounded-full p-0.5">
            <button
              type="button"
              onClick={() => setDevice("desktop")}
              aria-label={`Desktop view for ${project.name}`}
              className={`p-1.5 rounded-full transition-colors ${
                device === "desktop"
                  ? "bg-[#0A0C10] text-white"
                  : "text-slate-400 hover:text-slate-700"
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setDevice("mobile")}
              aria-label={`Mobile view for ${project.name}`}
              className={`p-1.5 rounded-full transition-colors ${
                device === "mobile"
                  ? "bg-[#0A0C10] text-white"
                  : "text-slate-400 hover:text-slate-700"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Clickable Live Website Container */}
        <div
          onClick={openLiveWebsite}
          role="link"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") openLiveWebsite();
          }}
          title={`Open ${project.name} live website`}
          className="relative h-[220px] flex items-center justify-center cursor-pointer overflow-hidden"
        >
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className={`relative overflow-hidden bg-white border border-slate-200/90 shadow-md ${
              device === "mobile"
                ? "w-[118px] h-[208px] rounded-[22px] border-[3px] border-[#0A0C10]"
                : "w-full h-full rounded-xl"
            }`}
          >
            {device === "desktop" && (
              <div className="flex items-center justify-between px-2.5 py-1.5 bg-slate-50 border-b border-slate-100">
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0066FF]" />
                </div>
                <span className="text-[9px] font-mono text-slate-400 truncate max-w-[180px]">
                  {project.live_url.replace(/^https?:\/\//, "")}
                </span>
              </div>
            )}
            <div className="relative w-full h-full overflow-hidden bg-slate-100">
              <img
                src={project.thumbnail_url}
                alt={project.name}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              {/* Hover Open Pill */}
              <div className="absolute inset-0 bg-[#0A0C10]/0 group-hover:bg-[#0A0C10]/30 transition-colors flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0066FF] text-white text-xs font-semibold shadow-xl">
                  Open Live Website
                  <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3
              onClick={openLiveWebsite}
              className="cursor-pointer font-display text-lg font-bold text-[#0A0C10] group-hover:text-[#0066FF] transition-colors"
            >
              {project.name}
            </h3>
            <span className="shrink-0 text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0066FF] border border-blue-200/70 font-semibold uppercase tracking-wider">
              Demo Website
            </span>
          </div>
          <p className="mt-1.5 text-sm text-slate-600 line-clamp-2 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-100">
          <a
            href={project.live_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-[#0A0C10] hover:border-[#0066FF] hover:text-[#0066FF] transition-colors"
          >
            View Live Demo
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={onRequestSimilar}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#0A0C10] text-white text-xs font-semibold hover:bg-[#0066FF] transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Request Similar
          </button>
        </div>
      </div>
    </motion.article>
  );
}
