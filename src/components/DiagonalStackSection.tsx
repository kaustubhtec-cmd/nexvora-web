"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Sparkles } from "lucide-react";
import type { Project } from "@/lib/types";

interface DiagonalStackSectionProps {
  projects: Project[];
  onRequestSimilar: (project: Project) => void;
}

export function DiagonalStackSection({
  projects,
  onRequestSimilar,
}: DiagonalStackSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [spotlightId, setSpotlightId] = useState<string | null>(null);

  const categories = useMemo(
    () => ["ALL", ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects]
  );

  const pulledProjects = useMemo(() => {
    if (spotlightId) {
      const found = projects.find((p) => p.id === spotlightId);
      return found ? [found] : [];
    }
    if (selectedCategory === "ALL") return [];
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory, spotlightId]);

  return (
    <section className="relative py-24 lg:py-32 bg-[#F5F5F3] border-t border-black/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center min-h-[540px]">
          {/* LEFT: Editorial Statement (Video 00:07–00:13) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-400">
              <div>01 · SIGNATURE WORK</div>
              <div className="text-slate-600 mt-0.5">
                Live Deployments: {projects.length}
              </div>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.06] tracking-[-0.02em] text-[#111216]">
              From raw concept to category leader — we craft websites that{" "}
              <em className="italic text-[#2563EB]">win customers.</em>
            </h2>

            <p className="text-sm text-slate-500 leading-relaxed">
              Filter by industry on the right or click any card in the 3D stack
              to inspect our live deployed websites.
            </p>
          </div>

          {/* CENTER: 3D Diagonal Fanning Stack + Pulled-Out Spotlight Cards */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[380px] [perspective:1200px]">
            {/* Background 3D Diagonal Card Stack */}
            <div className="relative w-full h-[340px] flex items-center justify-center">
              {projects.map((project, idx) => {
                const isPulled = pulledProjects.some((p) => p.id === project.id);
                const centerOffset = idx - (projects.length - 1) / 2;
                return (
                  <motion.div
                    key={project.id}
                    onClick={() =>
                      setSpotlightId((prev) =>
                        prev === project.id ? null : project.id
                      )
                    }
                    animate={{
                      x: isPulled ? 0 : centerOffset * 44,
                      y: isPulled ? 0 : centerOffset * -32,
                      rotateY: isPulled ? 0 : -34,
                      rotateX: isPulled ? 0 : 10,
                      scale: isPulled ? 1.08 : 0.88,
                      zIndex: isPulled ? 40 : 10 + idx,
                      opacity:
                        pulledProjects.length > 0 && !isPulled ? 0.35 : 1,
                    }}
                    whileHover={{
                      scale: isPulled ? 1.1 : 0.96,
                      y: isPulled ? -4 : centerOffset * -32 - 14,
                    }}
                    transition={{ type: "spring", stiffness: 220, damping: 22 }}
                    className="absolute w-[260px] sm:w-[320px] aspect-[16/10] rounded-2xl overflow-hidden bg-white border border-black/15 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.28)] cursor-pointer"
                  >
                    <img
                      src={project.thumbnail_url}
                      alt={project.name}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-end justify-between text-white">
                      <div>
                        <span className="text-[9px] font-mono uppercase tracking-wider text-blue-300">
                          Demo Website · {project.category}
                        </span>
                        <div className="font-display font-bold text-sm">
                          {project.name}
                        </div>
                      </div>
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="w-8 h-8 rounded-full bg-[#2563EB] flex items-center justify-center hover:bg-white hover:text-[#111216] transition"
                        title={`Open ${project.name}`}
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Action bar when a card is pulled out */}
            <AnimatePresence>
              {pulledProjects.length === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute -bottom-6 z-50 flex items-center gap-2.5"
                >
                  <a
                    href={pulledProjects[0].live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#111216] text-white text-xs font-semibold hover:bg-[#2563EB] transition shadow-lg"
                  >
                    Open Live Website <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onRequestSimilar(pulledProjects[0])}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-black/15 text-[#111216] text-xs font-semibold hover:border-[#2563EB] transition shadow-sm"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
                    Request Similar
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* RIGHT: Vertical Category Filter Rail (Exact Video 00:08–00:13) */}
          <div className="lg:col-span-3 flex flex-col lg:items-end space-y-2.5">
            {categories.map((cat) => {
              const count =
                cat === "ALL"
                  ? projects.length
                  : projects.filter((p) => p.category === cat).length;
              const active = selectedCategory === cat && !spotlightId;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSpotlightId(null);
                    setSelectedCategory(cat);
                  }}
                  className={`group inline-flex items-center gap-2.5 text-xs sm:text-sm font-mono transition-colors ${
                    active
                      ? "text-[#111216] font-bold"
                      : "text-slate-400 hover:text-[#111216]"
                  }`}
                >
                  <span>
                    {cat}{" "}
                    <sup className="text-[10px] opacity-60">{count}</sup>
                  </span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-all ${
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
