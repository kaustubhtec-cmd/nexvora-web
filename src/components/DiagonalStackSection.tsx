"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, ArrowRight, RotateCcw } from "lucide-react";
import type { Project } from "@/lib/types";

interface DiagonalStackSectionProps {
  projects?: Project[];
  onRequestSimilar?: (project: Project) => void;
}

const DEFAULT_REEL = [
  {
    id: "crownzair-fashion",
    name: "Crownzair Fashion",
    category: "Fashion & Clothing Store",
    thumbnail_url: "/assets/demos/crownzair.png",
  },
  {
    id: "aurepetalia-parfums",
    name: "Aurepetalia Parfums",
    category: "Luxury Perfume E-commerce",
    thumbnail_url: "/assets/demos/aurepetalia.png",
  },
  {
    id: "kesari-fashion",
    name: "Kesari Fashion",
    category: "Family Fashion Store",
    thumbnail_url: "/assets/demos/kesari.png",
  },
  {
    id: "aetheris-university",
    name: "Aetheris University",
    category: "University & Education",
    thumbnail_url: "/assets/demos/aetheris.png",
  },
  {
    id: "nexvora-builders",
    name: "NEXVORA Builders & Infra",
    category: "Societies, Offices & Campuses",
    thumbnail_url: "/assets/demos/nexvora-builders.png",
  },
];

export function DiagonalStackSection({ projects }: DiagonalStackSectionProps) {
  const slides =
    projects && projects.length > 0
      ? projects.map((p) => ({
          id: p.id,
          name: p.name,
          category: p.category,
          thumbnail_url: p.thumbnail_url,
        }))
      : DEFAULT_REEL;

  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [reelIdx, setReelIdx] = useState(0);

  // Cinematic auto-advancing showreel made strictly from your own demo websites
  useEffect(() => {
    if (!isOpen || !isPlaying) return;
    const timer = setInterval(() => {
      setReelIdx((prev) => (prev + 1) % slides.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [isOpen, isPlaying, slides.length]);

  const handleToggleContainer = () => {
    if (!isOpen) {
      setIsOpen(true);
      setIsPlaying(true);
      setReelIdx(0);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const handleCloseContainer = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(false);
    setIsPlaying(false);
  };

  const current = slides[reelIdx] || slides[0];

  return (
    <section className="relative py-20 lg:py-28 bg-white border-y border-black/[0.08] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Exact Video Stage: Giant Background Typography + Centered 3D Angled Hanging Container + Right Metrics */}
        <div className="relative min-h-[540px] sm:min-h-[600px] flex flex-col justify-between py-4">
          {/* Top-Left Giant Display Word (Exact Video "Precision" Position) */}
          <div className="relative z-10 pointer-events-none select-none">
            <span className="block text-[11px] font-mono uppercase tracking-[0.22em] text-[#FF4D1C] font-semibold mb-1">
              NEXVORA · SHOWREEL CONTAINER
            </span>
            <h2 className="font-display font-bold tracking-[-0.045em] leading-[0.88] text-[#0A0C10] text-[clamp(3.2rem,9vw,8rem)]">
              Precision
            </h2>
          </div>

          {/* CENTER: Exact 3D Isometric Camera-Angle Hanging Container */}
          <div className="relative z-20 my-6 lg:-my-16 flex flex-col items-center justify-center [perspective:1400px]">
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
              {/* Exact Crane Hook + 4-Point Angled Steel Cables */}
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

                {/* 4 Steel Rigging Cables matching isometric container top corners */}
                <line x1="258" y1="50" x2="42" y2="94" stroke="#334155" strokeWidth="2" />
                <line x1="262" y1="50" x2="452" y2="94" stroke="#334155" strokeWidth="2" />
                <line x1="259" y1="50" x2="92" y2="86" stroke="#94A3B8" strokeWidth="1.3" strokeDasharray="3 2" />
                <line x1="261" y1="50" x2="488" y2="86" stroke="#94A3B8" strokeWidth="1.3" strokeDasharray="3 2" />
              </svg>

              {/* 3D Isometric Camera-Angle Container Box */}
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
                {/* Right 3D Isometric Depth Side Wall (Exact Video Container Camera Angle) */}
                <div
                  style={{
                    backgroundColor: "#CBD5E1",
                    clipPath: "polygon(0 3%, 100% 0, 100% 97%, 0 100%)",
                  }}
                  className="hidden sm:block absolute top-0 -right-5 bottom-0 w-6 rounded-r-sm shadow-2xl border-r border-slate-400/50"
                />

                {/* Bottom 3D Underside Shadow Edge */}
                <div
                  style={{
                    backgroundColor: "#94A3B8",
                    clipPath: "polygon(0 0, 100% 0, 97% 100%, 3% 100%)",
                  }}
                  className="hidden sm:block absolute inset-x-0 -bottom-2.5 h-3 opacity-80"
                />

                {/* Main White & Orange Corrugated Steel Container Face */}
                <div className="relative w-full h-full rounded-md overflow-hidden border-[5px] border-slate-300 bg-[#0B0D14] shadow-[0_40px_90px_-24px_rgba(15,23,42,0.35)]">
                  {/* INSIDE SHOWREEL VIDEO: Animated Reel Made Strictly From YOUR 5 Demo Websites */}
                  <div className="relative w-full h-full bg-[#090A0F] overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={current.id}
                        initial={{ opacity: 0, scale: 1.08 }}
                        animate={{
                          opacity: 1,
                          scale: isPlaying ? 1 : 1.03,
                        }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                        className="absolute inset-0"
                      >
                        <img
                          src={current.thumbnail_url}
                          alt={current.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </motion.div>
                    </AnimatePresence>

                    {/* Live Showreel HUD Bar when open */}
                    {isOpen && (
                      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-black/90 via-black/45 to-transparent flex items-end justify-between gap-4 z-20">
                        <div>
                          <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-orange-300">
                            <span className="w-2 h-2 rounded-full bg-[#FF4D1C] animate-pulse" />
                            DEMO REEL · 0{reelIdx + 1} / 0{slides.length}
                          </div>
                          <div className="font-display text-lg sm:text-xl font-bold text-white mt-0.5">
                            {current.name}
                          </div>
                          <div className="text-xs text-slate-300">
                            {current.category}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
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
                            title="Close container doors"
                            className="p-2 rounded-full bg-white/15 border border-white/25 text-white hover:bg-white hover:text-[#0A0C10] transition"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Animated Progress Strip */}
                    {isOpen && (
                      <div className="absolute top-0 inset-x-0 flex gap-1.5 p-2.5 z-20">
                        {slides.map((s, idx) => (
                          <div
                            key={s.id}
                            className="flex-1 h-1 rounded-full bg-white/25 overflow-hidden"
                          >
                            <motion.div
                              key={`${idx}-${reelIdx}-${isPlaying}`}
                              initial={{ width: idx < reelIdx ? "100%" : "0%" }}
                              animate={{
                                width:
                                  idx < reelIdx
                                    ? "100%"
                                    : idx === reelIdx && isPlaying
                                    ? "100%"
                                    : idx === reelIdx
                                    ? "40%"
                                    : "0%",
                              }}
                              transition={{
                                duration: idx === reelIdx && isPlaying ? 3.2 : 0.2,
                                ease: "linear",
                              }}
                              className="h-full bg-[#FF4D1C]"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* LEFT WHITE CORRUGATED CONTAINER DOOR (Exact Video White & Orange Container) */}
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
                      NEXVORA · 2026
                    </div>
                    <div>
                      <div className="font-display font-bold text-2xl sm:text-3xl text-[#FF4D1C] leading-tight">
                        Websites
                        <span className="block text-[#0A0C10]">Enhanced</span>
                      </div>
                    </div>
                  </motion.div>

                  {/* RIGHT WHITE CORRUGATED CONTAINER DOOR WITH ICONIC ORANGE STRIPES */}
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
                    {/* Exact Iconic Diagonal Orange Stripes from Reference Video */}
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
                      DEMO REEL
                    </span>
                    <span className="relative z-10 px-3 py-1 rounded-full bg-[#0A0C10] text-white text-[11px] font-semibold shadow-md">
                      Click to Watch
                    </span>
                  </motion.div>

                  {/* Center Play Button Before Opening */}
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

            {/* Right-Side Vertical Metrics Rail (Exact Video 99% / 4.9★ / 100+ Position) */}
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

          {/* Bottom Row: Orange CTA on Left + Giant "Delivery" Word on Right (Exact Video Composition) */}
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <a
              href="#demos"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[#FF4D1C] text-white text-xs sm:text-sm font-semibold hover:bg-[#0A0C10] transition shadow-lg self-start"
            >
              Explore Demo Containers
              <ArrowRight className="w-4 h-4" />
            </a>

            <div className="font-display font-bold tracking-[-0.045em] leading-[0.88] text-[#0A0C10] text-[clamp(3.2rem,9vw,8rem)] text-left sm:text-right select-none pointer-events-none">
              Delivery
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
