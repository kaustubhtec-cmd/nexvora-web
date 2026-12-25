"use client";

import React, { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  PackageOpen,
} from "lucide-react";
import type { Project } from "@/lib/types";

const MOBILE_SCREENSHOTS: Record<string, string> = {
  "crownzair-fashion": "/assets/demos/mobile-crownzair.jpg",
  "aurepetalia-parfums": "/assets/demos/mobile-aurepetalia.jpg",
  "kesari-fashion": "/assets/demos/mobile-kesari.jpg",
  "aetheris-university": "/assets/demos/mobile-aetheris.jpg",
  "nexvora-builders": "/assets/demos/mobile-nexvora-builders.jpg",
};

interface RoyalWorkAndMobileSectionProps {
  projects: Project[];
  onRequestSimilar: (project: Project) => void;
}

export function RoyalWorkAndMobileSection({
  projects,
  onRequestSimilar,
}: RoyalWorkAndMobileSectionProps) {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [openingId, setOpeningId] = useState<string | null>(null);
  const [mobileIdx, setMobileIdx] = useState(0);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects]
  );

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  const activeMobile = projects[mobileIdx] || projects[0];
  const mobileSectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: mobileSectionRef,
    offset: ["start end", "end start"],
  });
  const bgStripX = useTransform(scrollYProgress, [0, 1], [-180, 180]);
  const bgStripXReverse = useTransform(scrollYProgress, [0, 1], [140, -140]);

  const handleOpenContainer = (project: Project) => {
    if (openingId) return;
    setOpeningId(project.id);
    // Let the container doors swing open smoothly, then navigate to the dedicated Demo Preview page!
    setTimeout(() => {
      router.push(`/demo/${project.id}`);
    }, 680);
  };

  return (
    <div className="royal-blue-stage text-white overflow-hidden">
      {/* LIVE DEMO WEBSITES — Separate Hanging 3D Containers with Opening Door Effect */}
      <section id="demos" className="relative py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Header Row — ONLY "Live Demo Websites" */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.02em]">
                Live Demo Websites
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-blue-100/80 max-w-lg">
                Click any hanging container to open its doors and inspect the
                full demo website — then click the image to launch the live
                site.
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111216] text-white text-xs font-semibold hover:bg-white hover:text-[#111216] transition-colors self-start sm:self-auto shadow-xl"
            >
              Start a project
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs font-medium transition-all border ${
                    active
                      ? "bg-white text-[#111216] border-white shadow-md"
                      : "bg-white/10 text-white/85 border-white/20 hover:bg-white/20"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Separate Hanging 3D Containers Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((project, idx) => (
                <HangingDemoContainer
                  key={project.id}
                  project={project}
                  index={idx}
                  isOpening={openingId === project.id}
                  onOpen={() => handleOpenContainer(project)}
                  onRequestSimilar={() => onRequestSimilar(project)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Mobile Showcase ("Flawless on every screen.") with Scroll-Linked Moving Background Website Strip */}
      {activeMobile && (
        <section
          id="featured"
          ref={mobileSectionRef}
          className="relative py-24 lg:py-32 border-t border-white/15 overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 text-center">
            <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-[-0.02em]">
              Flawless on every <em className="italic">screen.</em>
            </h2>

            <div className="relative mt-16 mb-12 flex items-center justify-center min-h-[540px]">
              {/* Scroll-Linked Moving Background Website Windows (Moves smoothly as you scroll!) */}
              <div className="pointer-events-none absolute inset-x-[-20%] top-1/2 -translate-y-1/2 space-y-5 opacity-55">
                <motion.div
                  style={{ x: bgStripX }}
                  className="flex items-center gap-5 w-max mx-auto"
                >
                  {[...projects, ...projects].map((p, idx) => (
                    <div
                      key={`row1-${p.id}-${idx}`}
                      className="w-[260px] sm:w-[320px] aspect-[16/10] rounded-2xl overflow-hidden border border-white/25 shadow-2xl bg-black/30 shrink-0"
                    >
                      <img
                        src={p.thumbnail_url}
                        alt=""
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  ))}
                </motion.div>

                <motion.div
                  style={{ x: bgStripXReverse }}
                  className="flex items-center gap-5 w-max mx-auto"
                >
                  {[...projects.slice().reverse(), ...projects.slice().reverse()].map(
                    (p, idx) => (
                      <div
                        key={`row2-${p.id}-${idx}`}
                        className="w-[260px] sm:w-[320px] aspect-[16/10] rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-black/30 shrink-0 opacity-75"
                      >
                        <img
                          src={p.thumbnail_url}
                          alt=""
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    )
                  )}
                </motion.div>
              </div>

              {/* Centered Realistic Mobile Phone Frame with Real Phone Screenshots */}
              <div className="relative z-20 flex items-center gap-4 sm:gap-6">
                <button
                  type="button"
                  onClick={() =>
                    setMobileIdx(
                      (prev) => (prev - 1 + projects.length) % projects.length
                    )
                  }
                  aria-label="Previous mobile preview"
                  className="w-11 h-11 rounded-full bg-black/50 backdrop-blur-md border border-white/30 flex items-center justify-center hover:bg-white hover:text-[#111216] transition shadow-xl"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div
                  className="group relative w-[265px] sm:w-[290px] h-[540px] sm:h-[580px] rounded-[44px] bg-[#0B0C10] p-2.5 shadow-[0_44px_100px_-15px_rgba(0,0,0,0.75)] border-[3px] border-white/25 block text-left"
                >
                  {/* Dynamic Island Notch */}
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 w-20 h-5 rounded-full bg-black" />

                  <div className="relative w-full h-full rounded-[34px] overflow-hidden bg-[#0B0C10]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeMobile.id}
                        src={
                          MOBILE_SCREENSHOTS[activeMobile.id] ||
                          activeMobile.thumbnail_url
                        }
                        alt={`${activeMobile.name} mobile view`}
                        initial={{ opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.35 }}
                        className="w-full h-full object-cover object-top"
                      />
                    </AnimatePresence>

                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/90 via-black/45 to-transparent text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-[9px] font-mono uppercase tracking-wider text-blue-300">
                        Mobile Preview
                      </span>
                      <div className="font-display font-bold text-sm">
                        {activeMobile.name}
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setMobileIdx((prev) => (prev + 1) % projects.length)
                  }
                  aria-label="Next mobile preview"
                  className="w-11 h-11 rounded-full bg-black/50 backdrop-blur-md border border-white/30 flex items-center justify-center hover:bg-white hover:text-[#111216] transition shadow-xl"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Project Selector Dots Below Phone */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
              {projects.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setMobileIdx(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all border ${
                    idx === mobileIdx
                      ? "bg-white text-[#111216] border-white shadow-md"
                      : "bg-white/10 text-white/80 border-white/20 hover:bg-white/20"
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>

            <p className="text-xs sm:text-sm text-blue-100/85 max-w-md mx-auto leading-relaxed">
              Engineered with responsive precision — smooth touch interactions,
              instant mobile loads, and seamless browsing across phones,
              tablets, and desktops.
            </p>
          </div>
        </section>
      )}
    </div>
  );
}

const CONTAINER_PALETTES = [
  { body: "#FF4D1C", side: "#C9350D", beam: "#D93D12", stripe: "#FFFFFF", text: "#FFFFFF", sub: "#FFE4DB" }, // Iconic Sethy Orange
  { body: "#F8FAFC", side: "#CBD5E1", beam: "#E2E8F0", stripe: "#FF4D1C", text: "#0F172A", sub: "#475569" }, // Iconic Sethy White/Silver
  { body: "#1E293B", side: "#0F172A", beam: "#0F172A", stripe: "#38BDF8", text: "#FFFFFF", sub: "#94A3B8" }, // Industrial Graphite
  { body: "#8E1128", side: "#5C0918", beam: "#6E0B1D", stripe: "#F6F3ED", text: "#FFFFFF", sub: "#FECDD3" }, // Aetheris Crimson
  { body: "#18181B", side: "#09090B", beam: "#09090B", stripe: "#D4A373", text: "#FFFFFF", sub: "#D4A373" }, // Builders Obsidian Gold
];

function HangingDemoContainer({
  project,
  index,
  isOpening,
  onOpen,
  onRequestSimilar,
}: {
  project: Project;
  index: number;
  isOpening: boolean;
  onOpen: () => void;
  onRequestSimilar: () => void;
}) {
  const pal = CONTAINER_PALETTES[index % CONTAINER_PALETTES.length];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="group flex flex-col items-center"
    >
      {/* Realistic Suspended 3D Shipping Container Rig (Exact Video Crane Hook + Chains + Isometric Steel Container) */}
      <motion.div
        animate={{
          rotate: isOpening ? 0 : [-1.1, 1.1, -1.1],
          y: isOpening ? -6 : [0, -4, 0],
        }}
        transition={{
          repeat: isOpening ? 0 : Infinity,
          duration: 4.8 + (index % 3) * 0.7,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: "top center" }}
        className="w-full flex flex-col items-center"
      >
        {/* Heavy Industrial Crane Hook + 4-Point Steel Rigging Cables */}
        <svg
          viewBox="0 0 360 84"
          fill="none"
          className="w-full max-w-[360px] h-[76px] -mb-2.5 pointer-events-none drop-shadow-md"
          aria-hidden="true"
        >
          {/* Top vertical hoist cable */}
          <line x1="180" y1="0" x2="180" y2="16" stroke="#CBD5E1" strokeWidth="3" />
          {/* Heavy Crane Block & Hook */}
          <rect x="167" y="10" width="26" height="16" rx="4" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />
          <path
            d="M180 26 V32 C180 36 174 37 174 41 C174 45 186 45 186 40"
            stroke="#E2E8F0"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Master Rigging Ring */}
          <circle cx="180" cy="43" r="4.5" stroke="#FFFFFF" strokeWidth="2" fill="#0F172A" />

          {/* 4-Point Angled Steel Chains to Container Corner Castings */}
          <line x1="178" y1="45" x2="26" y2="82" stroke="#F1F5F9" strokeWidth="1.8" />
          <line x1="182" y1="45" x2="314" y2="82" stroke="#F1F5F9" strokeWidth="1.8" />
          <line x1="179" y1="45" x2="54" y2="76" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 2" />
          <line x1="181" y1="45" x2="340" y2="76" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 2" />

          {/* Corner Shackle Pins */}
          <rect x="20" y="77" width="12" height="7" rx="1.5" fill="#334155" stroke="#E2E8F0" strokeWidth="1" />
          <rect x="308" y="77" width="12" height="7" rx="1.5" fill="#334155" stroke="#E2E8F0" strokeWidth="1" />
        </svg>

        {/* 3D Isometric Corrugated Steel Shipping Container */}
        <div
          onClick={onOpen}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onOpen();
          }}
          className="relative w-full aspect-[16/9.6] cursor-pointer [perspective:1200px] select-none"
        >
          {/* 3D Right Side Depth Wall (Gives authentic 3D shipping container box thickness) */}
          <div
            style={{
              backgroundColor: pal.side,
              clipPath: "polygon(0 6%, 100% 0, 100% 94%, 0 100%)",
            }}
            className="absolute top-0 -right-2.5 bottom-0 w-3.5 rounded-r-sm shadow-xl hidden sm:block"
          />

          {/* Main Container Chassis */}
          <div
            style={{
              borderColor: pal.beam,
              boxShadow: "0 30px 60px -18px rgba(0, 0, 0, 0.55), inset 0 2px 0 rgba(255,255,255,0.28)",
            }}
            className="relative w-full h-full rounded-md overflow-hidden border-[4px] bg-[#0B0D14]"
          >
            {/* INSIDE REVEAL: The Demo Website Screenshot Visible as Container Doors Open */}
            <img
              src={project.thumbnail_url}
              alt={project.name}
              loading="lazy"
              className={`w-full h-full object-cover object-top transition-transform duration-700 ${
                isOpening ? "scale-105" : "scale-100"
              }`}
            />

            {/* LEFT CORRUGATED STEEL CONTAINER DOOR */}
            <motion.div
              initial={false}
              animate={{
                x: isOpening ? "-104%" : "0%",
                rotateY: isOpening ? -52 : 0,
              }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{
                transformOrigin: "left center",
                backgroundColor: pal.body,
                backgroundImage:
                  "repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0px, rgba(0,0,0,0.12) 4px, rgba(255,255,255,0.12) 4px, rgba(255,255,255,0.12) 10px, rgba(0,0,0,0.06) 10px, rgba(0,0,0,0.06) 16px)",
              }}
              className="absolute inset-y-0 left-0 w-1/2 border-r-2 border-black/35 flex flex-col justify-between p-4 group-hover:-translate-x-1.5 transition-transform duration-300"
            >
              {/* Top & Bottom Structural Container Beams */}
              <div
                style={{ backgroundColor: pal.beam }}
                className="absolute inset-x-0 top-0 h-2.5 opacity-85"
              />
              <div
                style={{ backgroundColor: pal.beam }}
                className="absolute inset-x-0 bottom-0 h-2.5 opacity-85"
              />

              {/* Corner Twist-Lock Castings */}
              <span className="absolute top-1 left-1 w-3 h-2 rounded-[1px] bg-black/40 border border-white/25" />
              <span className="absolute bottom-1 left-1 w-3 h-2 rounded-[1px] bg-black/40 border border-white/25" />

              {/* Stencil Code */}
              <div className="relative z-10 pt-2">
                <div
                  style={{ color: pal.sub }}
                  className="text-[9px] font-mono font-bold uppercase tracking-[0.22em]"
                >
                  NXV-0{index + 1} · DEMO CONTAINER
                </div>
              </div>

              {/* Bold Container Side Typography (Sethy Container Style) */}
              <div className="relative z-10 pb-2">
                <div
                  style={{ color: pal.text }}
                  className="font-display font-bold text-lg sm:text-xl leading-[1.08] tracking-tight drop-shadow-xs"
                >
                  {project.name}
                </div>
                <div
                  style={{ color: pal.sub }}
                  className="text-[10px] font-mono uppercase tracking-wider mt-1"
                >
                  {project.category}
                </div>
              </div>

              {/* Vertical Steel Locking Bar */}
              <div className="absolute right-2 inset-y-3 w-1 rounded-full bg-black/25 shadow-inner" />
            </motion.div>

            {/* RIGHT CORRUGATED STEEL CONTAINER DOOR */}
            <motion.div
              initial={false}
              animate={{
                x: isOpening ? "104%" : "0%",
                rotateY: isOpening ? 52 : 0,
              }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{
                transformOrigin: "right center",
                backgroundColor: pal.body,
                backgroundImage:
                  "repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0px, rgba(0,0,0,0.12) 4px, rgba(255,255,255,0.12) 4px, rgba(255,255,255,0.12) 10px, rgba(0,0,0,0.06) 10px, rgba(0,0,0,0.06) 16px)",
              }}
              className="absolute inset-y-0 right-0 w-1/2 border-l-2 border-black/35 flex flex-col justify-between items-end p-4 text-right group-hover:translate-x-1.5 transition-transform duration-300 overflow-hidden"
            >
              {/* Top & Bottom Structural Container Beams */}
              <div
                style={{ backgroundColor: pal.beam }}
                className="absolute inset-x-0 top-0 h-2.5 opacity-85"
              />
              <div
                style={{ backgroundColor: pal.beam }}
                className="absolute inset-x-0 bottom-0 h-2.5 opacity-85"
              />

              {/* NEXVORA N Logo Watermark (Replaces Diagonal Stripes) */}
              <svg
                viewBox="0 0 48 48"
                fill="none"
                className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 w-[112px] h-[112px] opacity-[0.24]"
                aria-hidden="true"
              >
                <path
                  d="M4 12H10L13 15M44 36H38L35 33M38 6H42V10"
                  stroke={pal.text}
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.7"
                />
                <circle cx="4" cy="12" r="1.9" fill={pal.stripe} />
                <circle cx="44" cy="36" r="1.9" fill={pal.text} />
                <ellipse
                  cx="24"
                  cy="24"
                  rx="19"
                  ry="10.5"
                  transform="rotate(-24 24 24)"
                  stroke={pal.text}
                  strokeWidth="1.9"
                />
                <path
                  d="M14 33V15L29.5 33V15"
                  stroke={pal.text}
                  strokeWidth="3.8"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                />
                <path
                  d="M16.5 17.5L27 29.8"
                  stroke={pal.stripe}
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
                <path
                  d="M39 7L40.2 10.8L44 12L40.2 13.2L39 17L37.8 13.2L34 12L37.8 10.8L39 7Z"
                  fill={pal.stripe}
                />
              </svg>

              {/* Corner Twist-Lock Castings */}
              <span className="absolute top-1 right-1 w-3 h-2 rounded-[1px] bg-black/40 border border-white/25" />
              <span className="absolute bottom-1 right-1 w-3 h-2 rounded-[1px] bg-black/40 border border-white/25" />

              {/* Vertical Steel Locking Bar */}
              <div className="absolute left-2 inset-y-3 w-1 rounded-full bg-black/25 shadow-inner" />

              <span
                style={{ color: pal.text, borderColor: pal.text }}
                className="relative z-10 mt-2 px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-[0.2em] border opacity-85"
              >
                NEXVORA
              </span>

              <div className="relative z-10 mb-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0A0C10] text-white text-[11px] font-semibold shadow-lg">
                <PackageOpen className="w-3.5 h-3.5 text-[#38BDF8]" />
                {isOpening ? "Opening..." : "Open"}
              </div>
            </motion.div>
          </div>

          {/* Ground Drop Shadow beneath Floating Container */}
          <div className="mx-auto mt-3 w-[82%] h-3 rounded-full bg-black/30 blur-md" />
        </div>
      </motion.div>

      {/* Bottom Action Bar Below Container */}
      <div className="w-full mt-2 px-1 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onOpen}
          className="text-left group/title"
        >
          <div className="font-display font-bold text-base text-white group-hover/title:underline">
            {project.name}
          </div>
          <div className="text-xs text-blue-100/75">
            Click container to open &amp; view demo
          </div>
        </button>

        <button
          type="button"
          onClick={onRequestSimilar}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white hover:text-[#111216] text-[11px] font-semibold transition-colors shrink-0"
        >
          <Sparkles className="w-3 h-3" />
          Similar
        </button>
      </div>
    </motion.article>
  );
}
