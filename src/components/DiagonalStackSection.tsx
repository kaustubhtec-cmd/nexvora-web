"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCcw } from "lucide-react";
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
  image?: string;
  bg?: string;
}

const NEXVORA_AD_SCENES: AdScene[] = [
  {
    id: "scene-intro",
    badge: "NEXVORA WEB · OFFICIAL AD",
    headline: "We Build Crazy Websites.",
    subline: "Custom UI/UX · Wild Animations · Built to Grow Your Business",
    bg: "linear-gradient(135deg, #090A0F 0%, #1D4ED8 60%, #FF4D1C 100%)",
  },
  {
    id: "scene-crownzair",
    badge: "FASHION & STREETWEAR",
    headline: "Crownzair Fashion",
    subline: "High-impact lookbooks & fast e-commerce stores that sell.",
    image: "/assets/demos/crownzair.png",
  },
  {
    id: "scene-perfume",
    badge: "LUXURY E-COMMERCE",
    headline: "Aurepetalia Parfums",
    subline: "Premium brand storytelling crafted for luxury shoppers.",
    image: "/assets/demos/aurepetalia.png",
  },
  {
    id: "scene-university",
    badge: "EDUCATION & INSTITUTIONS",
    headline: "Aetheris University",
    subline: "Modern campus websites with interactive programs & admissions.",
    image: "/assets/demos/aetheris.png",
  },
  {
    id: "scene-builders",
    badge: "REAL ESTATE & INFRA",
    headline: "NEXVORA Builders",
    subline: "Societies, corporate offices, schools & colleges showcased in style.",
    image: "/assets/demos/nexvora-builders.png",
  },
  {
    id: "scene-outro",
    badge: "LAUNCH IN JUST 1 WEEK",
    headline: "Starting at ₹25,000",
    subline: "NEXVORA.Web — Build Beyond Digital · kaustubh.dev05@gmail.com",
    bg: "linear-gradient(135deg, #111216 0%, #2563EB 100%)",
  },
];

export function DiagonalStackSection(_props: DiagonalStackSectionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sceneIdx, setSceneIdx] = useState(0);

  useEffect(() => {
    if (!isOpen || !isPlaying) return;
    const timer = setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % NEXVORA_AD_SCENES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isOpen, isPlaying]);

  const handleToggleContainer = () => {
    if (!isOpen) {
      setIsOpen(true);
      setIsPlaying(true);
      setSceneIdx(0);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const handleCloseContainer = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(false);
    setIsPlaying(false);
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

          {/* CENTER: Exact 3D Isometric Angled Hanging Container with NEXVORA Ad Video Inside */}
          <div className="relative z-20 my-6 lg:-my-10 flex flex-col items-center justify-center [perspective:1400px]">
            <motion.div
              animate={{
                rotate: isOpen ? 0 : [-0.8, 0.8, -0.8],
                y: isOpen ? 0 : [0, -5, 0],
              }}
              transition={{
                repeat: isOpen ? 0 : Infinity,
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
                onClick={handleToggleContainer}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") handleToggleContainer();
                }}
                animate={{
                  rotateY: isOpen ? 0 : -14,
                  rotateX: isOpen ? 0 : 5,
                  scale: isOpen ? 1.03 : 1,
                }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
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
                  {/* INSIDE: Animated Advertisement Video About NEXVORA Web */}
                  <div className="relative w-full h-full bg-[#090A0F] overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={current.id}
                        initial={{ opacity: 0, scale: 1.08 }}
                        animate={{
                          opacity: 1,
                          scale: isPlaying ? 1 : 1.02,
                        }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.75, ease: "easeOut" }}
                        style={current.bg ? { background: current.bg } : undefined}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        {current.image ? (
                          <>
                            <img
                              src={current.image}
                              alt={current.headline}
                              className="w-full h-full object-cover object-top"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/20" />
                          </>
                        ) : null}

                        {/* Animated Motion-Graphics Ad Text Overlay — Sized Cleanly to Fit Inside Container */}
                        <div
                          className={`relative z-10 w-full px-5 sm:px-8 pt-8 pb-14 flex flex-col ${
                            current.image
                              ? "h-full justify-end items-start text-left"
                              : "h-full justify-center items-center text-center"
                          }`}
                        >
                          <motion.span
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="inline-block px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.18em] text-orange-200 mb-2"
                          >
                            {current.badge}
                          </motion.span>
                          <motion.h3
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.18 }}
                            className="font-serif text-xl sm:text-3xl md:text-4xl text-white leading-[1.08] drop-shadow-lg max-w-[90%]"
                          >
                            {current.headline}
                          </motion.h3>
                          <motion.p
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.25 }}
                            className="mt-1.5 text-[11px] sm:text-xs md:text-sm text-white/85 leading-snug max-w-[85%]"
                          >
                            {current.subline}
                          </motion.p>
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    {/* Progress Bars */}
                    {isOpen && (
                      <div className="absolute top-0 inset-x-0 flex gap-1.5 p-3 z-20">
                        {NEXVORA_AD_SCENES.map((s, idx) => (
                          <div
                            key={s.id}
                            className="flex-1 h-1 rounded-full bg-white/25 overflow-hidden"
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
                                    ? "40%"
                                    : "0%",
                              }}
                              transition={{
                                duration: idx === sceneIdx && isPlaying ? 3.0 : 0.2,
                                ease: "linear",
                              }}
                              className="h-full bg-[#FF4D1C]"
                            />
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Controls when open */}
                    {isOpen && (
                      <div className="absolute bottom-3.5 right-4 z-20 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsPlaying((p) => !p);
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-[#0A0C10] text-xs font-bold hover:bg-[#FF4D1C] hover:text-white transition"
                        >
                          {isPlaying ? (
                            <>
                              <Pause className="w-3.5 h-3.5" /> Pause
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5 fill-current" /> Play
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={handleCloseContainer}
                          title="Close container"
                          className="p-2 rounded-full bg-white/15 border border-white/25 text-white hover:bg-white hover:text-[#0A0C10] transition"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* LEFT WHITE CORRUGATED CONTAINER DOOR */}
                  <motion.div
                    initial={false}
                    animate={{
                      x: isOpen ? "-104%" : "0%",
                      rotateY: isOpen ? -55 : 0,
                    }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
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
                      x: isOpen ? "104%" : "0%",
                      rotateY: isOpen ? 55 : 0,
                    }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      transformOrigin: "right center",
                      backgroundColor: "#F1F5F9",
                      backgroundImage:
                        "repeating-linear-gradient(90deg, rgba(15,23,42,0.08) 0px, rgba(15,23,42,0.08) 5px, rgba(255,255,255,0.75) 5px, rgba(255,255,255,0.75) 12px, rgba(15,23,42,0.04) 12px, rgba(15,23,42,0.04) 18px)",
                    }}
                    className="absolute inset-y-0 right-0 w-1/2 border-l-2 border-slate-300 p-5 sm:p-7 flex flex-col justify-between items-end text-right pointer-events-none overflow-hidden"
                  >
                    <svg
                      viewBox="0 0 220 190"
                      fill="none"
                      className="absolute inset-0 w-full h-full"
                      aria-hidden="true"
                    >
                      <polygon points="35,175 100,25 130,25 65,175" fill="#FF4D1C" />
                      <polygon points="90,175 155,25 185,25 120,175" fill="#FF4D1C" />
                    </svg>
                    <span className="relative z-10 px-2.5 py-0.5 rounded bg-white/90 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#0A0C10] shadow-xs">
                      WATCH AD
                    </span>
                    <span className="relative z-10 px-3 py-1 rounded-full bg-[#0A0C10] text-white text-[11px] font-semibold shadow-md">
                      Click to Play
                    </span>
                  </motion.div>

                  {/* Center Play Button */}
                  {!isOpen && (
                    <div className="absolute inset-0 z-20 flex items-center justify-center">
                      <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FF4D1C] text-white border-4 border-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" />
                      </span>
                    </div>
                  )}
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
    </section>
  );
}
