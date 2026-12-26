"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import type { Project } from "@/lib/types";

interface HeroSectionProps {
  featuredProjects: Project[];
}

export function HeroSection({ featuredProjects }: HeroSectionProps) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  const items = featuredProjects.length > 0 ? featuredProjects : [];
  // Duplicate items smoothly for seamless continuous ribbon loop
  const ribbonItems = [...items, ...items, ...items, ...items];

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between bg-[#F5F5F3] text-[#111216] pt-28 pb-10 overflow-hidden"
    >
      {/* Top spacer */}
      <div className="h-4" />

      {/* Center Editorial Serif Stage + Sweeping Tilted 3D Card Ribbon (Video 00:00–00:05) */}
      <div className="relative flex flex-col items-center justify-center my-auto py-8">
        {/* Background Editorial Typography */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 text-center px-5 select-none pointer-events-none"
        >
          <p className="mb-4 text-[11px] font-mono uppercase tracking-[0.24em] text-[#2563EB] font-semibold">
            NEXVORA Web · Build Beyond Digital
          </p>
          <h1 className="font-serif text-[clamp(3.1rem,8vw,7.4rem)] leading-[0.95] tracking-[-0.025em] text-[#111216] max-w-5xl mx-auto">
            Let’s build some <em className="italic font-normal">crazy projects</em>{" "}
            <span className="block mt-1">together.</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg font-sans font-medium text-slate-700 max-w-xl mx-auto leading-relaxed">
            We design and build fast, modern websites for your business — simple
            to use and built to grow.
          </p>
          <p
            className="mt-3 text-2xl sm:text-3xl text-[#1E3A8A]/90 tracking-wide"
            style={{ fontFamily: "var(--font-calligraphy), cursive" }}
          >
            &ldquo;NEXVORA.WEB Turning Ideas Into Reality&rdquo;
          </p>
        </motion.div>

        {/* Sweeping Tilted 3D Ribbon of Real Website Cards Gliding Across the Hero */}
        <div
          className="relative z-20 w-full mt-2 sm:mt-4 mb-2 py-8 overflow-hidden"
          style={{
            transform: "rotate(-4deg)",
          }}
        >
          <div className="animate-ribbon items-center gap-5 px-4">
            {ribbonItems.map((project, idx) => {
              const key = `${project.id}-${idx}`;
              const isHovered = hoveredKey === key;
              return (
                <motion.a
                  key={key}
                  href="#demos"
                  onMouseEnter={() => setHoveredKey(key)}
                  onMouseLeave={() => setHoveredKey(null)}
                  animate={{
                    scale: isHovered ? 1.18 : 1,
                    rotate: isHovered ? 4 : 0,
                    y: isHovered ? -12 : 0,
                    zIndex: isHovered ? 40 : 1,
                  }}
                  transition={{ type: "spring", stiffness: 280, damping: 22 }}
                  className="group relative shrink-0 w-[230px] sm:w-[290px] aspect-[16/10] rounded-2xl overflow-hidden bg-white border border-black/10 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.22)] cursor-pointer"
                >
                  <img
                    src={project.thumbnail_url}
                    alt={project.name}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-3.5 flex flex-col justify-between">
                    <span className="self-start px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-[9px] font-mono uppercase tracking-wider text-white">
                      Demo Website
                    </span>
                    <div className="flex items-end justify-between text-white">
                      <div>
                        <div className="font-display font-bold text-sm leading-tight">
                          {project.name}
                        </div>
                        <div className="text-[10px] text-white/75">
                          {project.category}
                        </div>
                      </div>
                      <span className="w-7 h-7 rounded-full bg-[#2563EB] flex items-center justify-center">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Scroll Prompt (Exact Video Bottom Indicator) */}
      <div className="relative z-10 flex flex-col items-center gap-2 text-slate-400">
        <span className="text-[10px] font-mono uppercase tracking-[0.26em]">
          Scroll to explore
        </span>
        <div className="w-4 h-7 rounded-full border border-slate-400/70 flex justify-center pt-1.5">
          <motion.span
            animate={{ y: [0, 7, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            className="w-1 h-1.5 rounded-full bg-[#2563EB]"
          />
        </div>
      </div>
    </section>
  );
}
