"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/lib/types";

interface DiagonalStackSectionProps {
  projects?: Project[];
  onRequestSimilar?: (project: Project) => void;
}

interface AdScene {
  id: string;
  badge: string;
  headline: string;
  subline: string;
  quote?: string;
  image?: string;
  bg?: string;
}

const NEXVORA_AD_SCENES: AdScene[] = [
  {
    id: "scene-intro",
    badge: "NEXVORA WEB · OFFICIAL AD",
    headline: "We Build Crazy Websites.",
    subline: "Custom UI/UX · Bold Animations · Built to Grow Your Business",
    quote: "NEXVORA.WEB Turning Ideas Into Reality",
    bg: "radial-gradient(circle at 30% 30%, #2563EB 0%, #090A0F 75%)",
  },
  {
    id: "scene-crownzair",
    badge: "01 · FASHION & STREETWEAR",
    headline: "Crownzair Fashion",
    subline: "High-impact lookbooks & fast e-commerce stores that sell.",
    image: "/assets/demos/crownzair.png",
  },
  {
    id: "scene-perfume",
    badge: "02 · LUXURY E-COMMERCE",
    headline: "Aurepetalia Parfums",
    subline: "Premium brand storytelling crafted for luxury shoppers.",
    image: "/assets/demos/aurepetalia.png",
  },
  {
    id: "scene-university",
    badge: "03 · EDUCATION & INSTITUTIONS",
    headline: "Aetheris University",
    subline: "Modern campus websites with interactive programs & admissions.",
    image: "/assets/demos/aetheris.png",
  },
  {
    id: "scene-builders",
    badge: "04 · REAL ESTATE & INFRA",
    headline: "NEXVORA Builders",
    subline: "Societies, corporate offices, schools & colleges showcased in style.",
    image: "/assets/demos/nexvora-builders.png",
  },
  {
    id: "scene-outro",
    badge: "LAUNCH IN JUST 1 WEEK",
    headline: "Starting at ₹10,000",
    subline: "NEXVORA.Web — Build Beyond Digital · kaustubh.dev05@gmail.com",
    bg: "radial-gradient(circle at 70% 30%, #FF4D1C 0%, #0A0C10 75%)",
  },
];

export function DiagonalStackSection(_props: DiagonalStackSectionProps) {
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sceneIdx, setSceneIdx] = useState(0);

  // Fast kinetic transition-edit pacing (2.6s per cut)
  useEffect(() => {
    if (!fullscreen || !isPlaying) return;
    const timer = setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % NEXVORA_AD_SCENES.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [fullscreen, isPlaying]);

  // Close fullscreen on Escape key
  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleCloseFullscreen();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullscreen]);

  const handleOpenSequence = () => {
    if (doorsOpen) return;
    setDoorsOpen(true);
    setSceneIdx(0);
    // Doors swing open first, then polygon-wipe expands to full screen!
    setTimeout(() => {
      setFullscreen(true);
      setIsPlaying(true);
    }, 520);
  };

  const handleCloseFullscreen = () => {
    setFullscreen(false);
    setIsPlaying(false);
    setTimeout(() => setDoorsOpen(false), 250);
  };

  const current = NEXVORA_AD_SCENES[sceneIdx];

  return (
    <section className="relative py-20 lg:py-28 bg-white border-y border-black/[0.08] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="relative min-h-[500px] sm:min-h-[560px] flex flex-col justify-between py-2">
          {/* Top-Left Giant Display Word */}
          <div className="relative z-10 pointer-events-none select-none">
            <span className="block text-[11px] font-mono uppercase tracking-[0.22em] text-[#FF4D1C] font-semibold mb-1">
              NEXVORA WEB · ADVERTISEMENT
            </span>
            <h2 className="font-display font-bold tracking-[-0.045em] leading-[0.88] text-[#0A0C10] text-[clamp(3.2rem,9vw,7.8rem)]">
              NEXVORA
            </h2>
          </div>

          {/* CENTER: Exact 3D Isometric Angled Hanging Container */}
          <div className="relative z-20 my-6 lg:-my-10 flex flex-col items-center justify-center [perspective:1400px]">
            <motion.div
              animate={{
                rotate: doorsOpen ? 0 : [-0.8, 0.8, -0.8],
                y: doorsOpen ? 0 : [0, -5, 0],
              }}
              transition={{
                repeat: doorsOpen ? 0 : Infinity,
                duration: 5.4,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "top center" }}
              className="w-full max-w-[660px] flex flex-col items-center"
            >
              {/* Crane Hook + 4-Point Angled Steel Cables */}
              <svg
                viewBox="0 0 520 96"
                fill="none"
                className="w-full max-w-[520px] h-[86px] -mb-3 pointer-events-none"
                aria-hidden="true"
              >
                <line x1="260" y1="0" x2="260" y2="18" stroke="#64748B" strokeWidth="3.2" />
                <rect x="245" y="12" width="30" height="17" rx="4" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />
                <path
                  d="M260 29 V36 C260 40 253 41 253 45 C253 49 267 49 267 44"
                  stroke="#334155"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="260" cy="48" r="4.5" stroke="#0F172A" strokeWidth="2" fill="#FFFFFF" />
                <line x1="258" y1="50" x2="42" y2="94" stroke="#334155" strokeWidth="2" />
                <line x1="262" y1="50" x2="452" y2="94" stroke="#334155" strokeWidth="2" />
                <line x1="259" y1="50" x2="92" y2="86" stroke="#94A3B8" strokeWidth="1.3" strokeDasharray="3 2" />
                <line x1="261" y1="50" x2="488" y2="86" stroke="#94A3B8" strokeWidth="1.3" strokeDasharray="3 2" />
              </svg>

              {/* 3D Isometric Camera-Angle Container */}
              <motion.div
                onClick={handleOpenSequence}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") handleOpenSequence();
                }}
                animate={{
                  rotateY: doorsOpen ? 0 : -14,
                  rotateX: doorsOpen ? 0 : 5,
                  scale: doorsOpen ? 1.05 : 1,
                }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: "preserve-3d" }}
                className="group relative w-full aspect-[16/9.2] cursor-pointer select-none"
              >
                {/* Right 3D Depth Side Wall */}
                <div
                  style={{
                    backgroundColor: "#CBD5E1",
                    clipPath: "polygon(0 3%, 100% 0, 100% 97%, 0 100%)",
                  }}
                  className="hidden sm:block absolute top-0 -right-5 bottom-0 w-6 rounded-r-sm shadow-2xl border-r border-slate-400/50"
                />

                {/* Bottom 3D Edge */}
                <div
                  style={{
                    backgroundColor: "#94A3B8",
                    clipPath: "polygon(0 0, 100% 0, 97% 100%, 3% 100%)",
                  }}
                  className="hidden sm:block absolute inset-x-0 -bottom-2.5 h-3 opacity-80"
                />

                {/* Main White & Orange Corrugated Container */}
                <div className="relative w-full h-full rounded-md overflow-hidden border-[5px] border-slate-300 bg-[#0B0D14] shadow-[0_40px_90px_-24px_rgba(15,23,42,0.35)]">
                  {/* Inside Preview Flash as Doors Open */}
                  <div className="absolute inset-0 bg-[#090A0F] flex items-center justify-center">
                    <img
                      src="/assets/demos/crownzair.png"
                      alt="NEXVORA Web Ad"
                      className="w-full h-full object-cover object-top opacity-75"
                    />
                  </div>

                  {/* LEFT WHITE CORRUGATED CONTAINER DOOR */}
                  <motion.div
                    initial={false}
                    animate={{
                      x: doorsOpen ? "-104%" : "0%",
                      rotateY: doorsOpen ? -55 : 0,
                    }}
                    transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      transformOrigin: "left center",
                      backgroundColor: "#F1F5F9",
                      backgroundImage:
                        "repeating-linear-gradient(90deg, rgba(15,23,42,0.08) 0px, rgba(15,23,42,0.08) 5px, rgba(255,255,255,0.75) 5px, rgba(255,255,255,0.75) 12px, rgba(15,23,42,0.04) 12px, rgba(15,23,42,0.04) 18px)",
                    }}
                    className="absolute inset-y-0 left-0 w-1/2 border-r-2 border-slate-300 p-5 sm:p-7 flex flex-col justify-between pointer-events-none"
                  >
                    <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-slate-400">
                      NEXVORA · AD VIDEO
                    </div>
                    <div>
                      <div className="font-display font-bold text-2xl sm:text-3xl text-[#FF4D1C] leading-tight">
                        Websites
                        <span className="block text-[#0A0C10]">Enhanced</span>
                      </div>
                    </div>
                  </motion.div>

                  {/* RIGHT WHITE CORRUGATED CONTAINER DOOR WITH ORANGE STRIPES */}
                  <motion.div
                    initial={false}
                    animate={{
                      x: doorsOpen ? "104%" : "0%",
                      rotateY: doorsOpen ? 55 : 0,
                    }}
                    transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      transformOrigin: "right center",
                      backgroundColor: "#F1F5F9",
                      backgroundImage:
                        "repeating-linear-gradient(90deg, rgba(15,23,42,0.08) 0px, rgba(15,23,42,0.08) 5px, rgba(255,255,255,0.75) 5px, rgba(255,255,255,0.75) 12px, rgba(15,23,42,0.04) 12px, rgba(15,23,42,0.04) 18px)",
                    }}
                    className="absolute inset-y-0 right-0 w-1/2 border-l-2 border-slate-300 p-5 sm:p-7 flex flex-col justify-between items-end text-right pointer-events-none overflow-hidden"
                  >
                    {/* NEXVORA N Logo Watermark (Replaces Diagonal Stripes) */}
                    <svg
                      viewBox="0 0 48 48"
                      fill="none"
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-[150px] h-[150px] sm:w-[175px] sm:h-[175px] opacity-[0.22]"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 12H10L13 15M44 36H38L35 33M38 6H42V10"
                        stroke="#0A0C10"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity="0.7"
                      />
                      <circle cx="4" cy="12" r="1.9" fill="#0066FF" />
                      <circle cx="44" cy="36" r="1.9" fill="#0A0C10" />
                      <ellipse
                        cx="24"
                        cy="24"
                        rx="19"
                        ry="10.5"
                        transform="rotate(-24 24 24)"
                        stroke="#0A0C10"
                        strokeWidth="1.9"
                      />
                      <path
                        d="M14 33V15L29.5 33V15"
                        stroke="#0A0C10"
                        strokeWidth="3.8"
                        strokeLinecap="square"
                        strokeLinejoin="miter"
                      />
                      <path
                        d="M16.5 17.5L27 29.8"
                        stroke="#0066FF"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                      />
                      <path
                        d="M39 7L40.2 10.8L44 12L40.2 13.2L39 17L37.8 13.2L34 12L37.8 10.8L39 7Z"
                        fill="#0066FF"
                      />
                    </svg>
                    <span className="relative z-10 px-2.5 py-0.5 rounded bg-white/90 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#0A0C10] shadow-xs">
                      FULLSCREEN AD
                    </span>
                    <span className="relative z-10 px-3 py-1 rounded-full bg-[#0A0C10] text-white text-[11px] font-semibold shadow-md">
                      Click to Open
                    </span>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right-Side Vertical Metrics Rail */}
            <div className="hidden lg:flex flex-col justify-center gap-6 absolute right-0 top-1/2 -translate-y-1/2 text-right">
              <div>
                <div className="font-display text-3xl font-bold text-[#0A0C10]">99%</div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Speed Score
                </div>
              </div>
              <div className="w-10 h-px bg-slate-200 ml-auto" />
              <div>
                <div className="font-display text-3xl font-bold text-[#0A0C10]">4.9★</div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Client Rating
                </div>
              </div>
              <div className="w-10 h-px bg-slate-200 ml-auto" />
              <div>
                <div className="font-display text-3xl font-bold text-[#FF4D1C]">1 Wk</div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Fast Launch
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FULL-SCREEN POLYGON-WIPE TRANSITION-EDIT AD PLAYER (Exact Video 00:11–00:12 Opening Effect) */}
      <AnimatePresence>
        {fullscreen && (
          <motion.div
            initial={{
              clipPath: "polygon(28% 24%, 72% 18%, 74% 76%, 26% 82%)",
              opacity: 0.4,
            }}
            animate={{
              clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
              opacity: 1,
            }}
            exit={{
              clipPath: "polygon(30% 25%, 70% 20%, 72% 75%, 28% 80%)",
              opacity: 0,
            }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] bg-[#090A0F] text-white overflow-hidden"
          >
            {/* Top Animated Story Progress Bars */}
            <div className="absolute top-0 inset-x-0 z-30 flex gap-2 px-5 sm:px-8 pt-5">
              {NEXVORA_AD_SCENES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSceneIdx(idx)}
                  aria-label={`Jump to ${s.headline}`}
                  className="flex-1 h-1.5 rounded-full bg-white/20 overflow-hidden cursor-pointer"
                >
                  <motion.div
                    key={`${idx}-${sceneIdx}-${isPlaying}`}
                    initial={{ width: idx < sceneIdx ? "100%" : "0%" }}
                    animate={{
                      width:
                        idx < sceneIdx
                          ? "100%"
                          : idx === sceneIdx && isPlaying
                          ? "100%"
                          : idx === sceneIdx
                          ? "45%"
                          : "0%",
                    }}
                    transition={{
                      duration: idx === sceneIdx && isPlaying ? 2.6 : 0.2,
                      ease: "linear",
                    }}
                    className="h-full bg-[#FACC15]"
                  />
                </button>
              ))}
            </div>

            {/* Top-Right Close Button */}
            <button
              type="button"
              onClick={handleCloseFullscreen}
              aria-label="Close fullscreen ad"
              className="absolute top-10 right-6 z-40 w-11 h-11 rounded-full bg-black/60 backdrop-blur-md border border-white/25 text-white flex items-center justify-center hover:bg-[#FACC15] hover:text-[#0A0C10] transition"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Fullscreen Transition-Edit Scene Stage */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{
                  clipPath: "polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)",
                  scale: 1.08,
                }}
                animate={{
                  clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                  scale: 1,
                }}
                exit={{
                  clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
                  scale: 0.96,
                }}
                transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
                style={current.bg ? { background: current.bg } : undefined}
                className="relative w-full h-full overflow-hidden"
              >
                {/* Full-bleed background image (absolute inset-0 so it NEVER clips or squeezes text!) */}
                {current.image && (
                  <>
                    <motion.img
                      src={current.image}
                      alt={current.headline}
                      initial={{ scale: 1.12 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 2.6, ease: "easeOut" }}
                      className="absolute inset-0 w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090A0F] via-[#090A0F]/45 to-[#090A0F]/35" />
                  </>
                )}

                {/* Centered Clean Typography Overlay — Guaranteed Zero Text Cutoff */}
                <div className="relative z-10 w-full h-full max-w-5xl mx-auto px-6 sm:px-12 flex flex-col justify-center items-center text-center">
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12, duration: 0.35 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-[#FACC15]/50 text-xs font-mono uppercase tracking-[0.24em] text-[#FACC15] mb-5"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#FACC15] animate-pulse" />
                    {current.badge}
                  </motion.div>

                  <motion.h3
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.18, duration: 0.42 }}
                    className="font-serif text-4xl sm:text-6xl lg:text-8xl text-white leading-[1.02] tracking-tight drop-shadow-2xl"
                  >
                    {current.headline}
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.28, duration: 0.4 }}
                    className="mt-5 text-base sm:text-xl text-white/90 max-w-2xl leading-relaxed"
                  >
                    {current.subline}
                  </motion.p>

                  {current.quote && (
                    <motion.p
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.38, duration: 0.45 }}
                      className="mt-5 text-3xl sm:text-5xl text-[#FACC15] tracking-wide drop-shadow-lg"
                      style={{ fontFamily: "var(--font-calligraphy), cursive" }}
                    >
                      &ldquo;{current.quote}&rdquo;
                    </motion.p>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Cinema Controls */}
            <div className="absolute bottom-7 inset-x-0 z-40 px-6 sm:px-10 flex items-center justify-between max-w-5xl mx-auto">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-white/70">
                0{sceneIdx + 1} / 0{NEXVORA_AD_SCENES.length} · NEXVORA.WEB
              </span>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setSceneIdx(
                      (prev) =>
                        (prev - 1 + NEXVORA_AD_SCENES.length) %
                        NEXVORA_AD_SCENES.length
                    )
                  }
                  aria-label="Previous scene"
                  className="w-10 h-10 rounded-full bg-white/15 border border-white/25 flex items-center justify-center hover:bg-white hover:text-[#0A0C10] transition"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FACC15] text-[#0A0C10] text-xs font-bold hover:bg-white transition shadow-lg"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-4 h-4" /> Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-current" /> Play
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSceneIdx((prev) => (prev + 1) % NEXVORA_AD_SCENES.length)
                  }
                  aria-label="Next scene"
                  className="w-10 h-10 rounded-full bg-white/15 border border-white/25 flex items-center justify-center hover:bg-white hover:text-[#0A0C10] transition"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
