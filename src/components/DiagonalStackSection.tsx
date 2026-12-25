"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Megaphone,
  Play,
  Pause,
  Volume2,
  VolumeX,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import type { Project } from "@/lib/types";

interface DiagonalStackSectionProps {
  projects?: Project[];
  onRequestSimilar?: (project: Project) => void;
}

const HIGHLIGHTS = [
  "Custom UI/UX & 3D animations — zero cheap templates",
  "Mobile-first, fast loading & cyber-security built in",
  "Complete website live in 1 week starting at ₹25,000",
];

export function DiagonalStackSection(_props: DiagonalStackSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const handleContainerClick = () => {
    const v = videoRef.current;
    if (!v) return;

    if (!isPlaying) {
      v.muted = false;
      setIsMuted(false);
      v.play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  return (
    <section className="relative py-24 lg:py-32 bg-[#F5F5F3] border-t border-black/[0.06] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* LEFT: Clear NEXVORA Advertisement Pitch */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/10 border border-[#2563EB]/25 text-[11px] font-mono uppercase tracking-[0.18em] text-[#2563EB] font-semibold">
              <Megaphone className="w-3.5 h-3.5" />
              NEXVORA Advertisement
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.04] tracking-[-0.02em] text-[#111216]">
              See how we build{" "}
              <em className="italic text-[#2563EB]">unforgettable</em> websites.
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Click the hanging video container to watch our showcase reel with
              sound. Audio stays off until you click play.
            </p>

            <ul className="space-y-2.5 pt-1">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-slate-700 font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#111216] text-white text-xs sm:text-sm font-semibold hover:bg-[#2563EB] transition shadow-lg"
              >
                Get Your Website
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center gap-1.5 px-6 py-3.5 rounded-full bg-white border border-black/15 text-[#111216] text-xs sm:text-sm font-semibold hover:border-[#2563EB] transition"
              >
                View Pricing
              </a>
            </div>
          </div>

          {/* RIGHT: Hanging 3D Corrugated Video Container (Click to Open & Play With Audio) */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <motion.div
              animate={{
                rotate: isPlaying ? 0 : [-0.9, 0.9, -0.9],
                y: isPlaying ? 0 : [0, -4, 0],
              }}
              transition={{
                repeat: isPlaying ? 0 : Infinity,
                duration: 5.2,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "top center" }}
              className="w-full max-w-[600px] flex flex-col items-center"
            >
              {/* Industrial Crane Hook & 4-Point Steel Rigging Chains */}
              <svg
                viewBox="0 0 460 88"
                fill="none"
                className="w-full max-w-[460px] h-[78px] -mb-2.5 pointer-events-none drop-shadow-sm"
                aria-hidden="true"
              >
                <line x1="230" y1="0" x2="230" y2="16" stroke="#475569" strokeWidth="3.2" />
                <rect x="215" y="10" width="30" height="17" rx="4" fill="#111216" stroke="#64748B" strokeWidth="1.6" />
                <path
                  d="M230 27 V34 C230 38 223 39 223 43 C223 47 237 47 237 42"
                  stroke="#334155"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="230" cy="45" r="4.5" stroke="#111216" strokeWidth="2" fill="#FFFFFF" />

                {/* 4-Point Angled Steel Chains */}
                <line x1="228" y1="47" x2="28" y2="86" stroke="#334155" strokeWidth="2" />
                <line x1="232" y1="47" x2="432" y2="86" stroke="#334155" strokeWidth="2" />
                <line x1="229" y1="47" x2="70" y2="80" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 2" />
                <line x1="231" y1="47" x2="390" y2="80" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 2" />

                {/* Corner Shackles */}
                <rect x="20" y="81" width="16" height="7" rx="1.5" fill="#111216" stroke="#94A3B8" strokeWidth="1" />
                <rect x="424" y="81" width="16" height="7" rx="1.5" fill="#111216" stroke="#94A3B8" strokeWidth="1" />
              </svg>

              {/* 3D Shipping Container Video Frame */}
              <div className="relative w-full [perspective:1200px]">
                {/* Right 3D Depth Wall */}
                <div
                  style={{
                    backgroundColor: "#C9350D",
                    clipPath: "polygon(0 4%, 100% 0, 100% 96%, 0 100%)",
                  }}
                  className="hidden sm:block absolute top-0 -right-3 bottom-0 w-4 rounded-r-sm shadow-xl"
                />

                {/* Main Corrugated Container Housing */}
                <div
                  onClick={handleContainerClick}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") handleContainerClick();
                  }}
                  className="group relative w-full aspect-[16/10] rounded-lg overflow-hidden border-[5px] border-[#D93D12] bg-[#090A0F] shadow-[0_36px_80px_-20px_rgba(17,18,22,0.45)] cursor-pointer"
                >
                  {/* Advertisement Video — Muted & Paused until clicked! */}
                  <video
                    ref={videoRef}
                    src="/assets/nexvora-ad.mp4"
                    playsInline
                    preload="metadata"
                    onEnded={() => setIsPlaying(false)}
                    className="w-full h-full object-contain bg-[#090A0F]"
                  />

                  {/* Left Corrugated Container Door (Slides open when clicked to play!) */}
                  <motion.div
                    initial={false}
                    animate={{
                      x: isPlaying ? "-104%" : "0%",
                      rotateY: isPlaying ? -52 : 0,
                    }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      transformOrigin: "left center",
                      backgroundColor: "#FF4D1C",
                      backgroundImage:
                        "repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0px, rgba(0,0,0,0.12) 5px, rgba(255,255,255,0.12) 5px, rgba(255,255,255,0.12) 12px, rgba(0,0,0,0.06) 12px, rgba(0,0,0,0.06) 18px)",
                    }}
                    className="absolute inset-y-0 left-0 w-1/2 border-r-2 border-black/35 p-5 sm:p-6 flex flex-col justify-between pointer-events-none"
                  >
                    <div className="text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-orange-100">
                      NXV-AD · SHOWREEL
                    </div>
                    <div>
                      <div className="font-display font-bold text-2xl sm:text-3xl text-white leading-tight">
                        NEXVORA
                        <span className="block text-sm sm:text-base font-medium text-orange-100 mt-0.5">
                          Web Advertisement
                        </span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Right Corrugated Container Door (Slides open when clicked to play!) */}
                  <motion.div
                    initial={false}
                    animate={{
                      x: isPlaying ? "104%" : "0%",
                      rotateY: isPlaying ? 52 : 0,
                    }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      transformOrigin: "right center",
                      backgroundColor: "#FF4D1C",
                      backgroundImage:
                        "repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0px, rgba(0,0,0,0.12) 5px, rgba(255,255,255,0.12) 5px, rgba(255,255,255,0.12) 12px, rgba(0,0,0,0.06) 12px, rgba(0,0,0,0.06) 18px)",
                    }}
                    className="absolute inset-y-0 right-0 w-1/2 border-l-2 border-black/35 p-5 sm:p-6 flex flex-col justify-between items-end text-right pointer-events-none overflow-hidden"
                  >
                    {/* Iconic Diagonal Container Stripes */}
                    <svg
                      viewBox="0 0 200 180"
                      fill="none"
                      className="absolute inset-0 w-full h-full"
                      aria-hidden="true"
                    >
                      <polygon points="50,165 105,20 132,20 77,165" fill="#FFFFFF" opacity="0.22" />
                      <polygon points="95,165 150,20 177,20 122,165" fill="#FFFFFF" opacity="0.34" />
                    </svg>
                    <span className="relative z-10 px-2.5 py-0.5 rounded border border-white/60 text-[10px] font-mono uppercase tracking-[0.2em] text-white">
                      WITH AUDIO
                    </span>
                    <span className="relative z-10 text-xs font-mono text-orange-100">
                      Click to open &amp; play
                    </span>
                  </motion.div>

                  {/* Center Play Button Overlay (When Closed / Paused) */}
                  {!isPlaying && (
                    <div className="absolute inset-0 z-20 flex items-center justify-center">
                      <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#111216] text-white border-2 border-white/80 flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:bg-[#2563EB] transition-all duration-300">
                        <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" />
                      </span>
                    </div>
                  )}

                  {/* Floating Controls When Playing */}
                  {isPlaying && (
                    <div className="absolute bottom-3 right-3 z-30 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={toggleMute}
                        aria-label={isMuted ? "Unmute" : "Mute"}
                        className="w-9 h-9 rounded-full bg-black/70 backdrop-blur-md border border-white/25 text-white flex items-center justify-center hover:bg-[#2563EB] transition"
                      >
                        {isMuted ? (
                          <VolumeX className="w-4 h-4" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleContainerClick();
                        }}
                        aria-label="Pause video"
                        className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-full bg-black/70 backdrop-blur-md border border-white/25 text-white text-xs font-semibold hover:bg-[#FF4D1C] transition"
                      >
                        <Pause className="w-3.5 h-3.5" />
                        Pause
                      </button>
                    </div>
                  )}
                </div>

                {/* Ground Shadow */}
                <div className="mx-auto mt-4 w-[82%] h-3.5 rounded-full bg-black/20 blur-md" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
