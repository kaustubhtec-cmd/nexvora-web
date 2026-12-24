"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ExternalLink,
  Monitor,
  Smartphone,
  Sparkles,
  Globe,
} from "lucide-react";
import type { Project } from "@/lib/types";

const MOBILE_SCREENSHOTS: Record<string, string> = {
  "crownzair-fashion": "/assets/demos/mobile-crownzair.jpg",
  "aurepetalia-parfums": "/assets/demos/mobile-aurepetalia.jpg",
  "kesari-fashion": "/assets/demos/mobile-kesari.jpg",
  "aetheris-university": "/assets/demos/mobile-aetheris.jpg",
  "nexvora-builders": "/assets/demos/mobile-nexvora-builders.jpg",
};

export function DemoPreviewPageClient({ project }: { project: Project }) {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

  const openLiveSite = () => {
    window.open(project.live_url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-[#0B0D14] text-white selection:bg-[#2563EB]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-[#0B0D14]/85 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#demos"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white hover:text-[#0B0D14] text-xs font-semibold transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Live Demo Websites
          </Link>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-full bg-white/10 border border-white/15 p-1">
              <button
                type="button"
                onClick={() => setDevice("desktop")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                  device === "desktop"
                    ? "bg-white text-[#0B0D14]"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                Desktop
              </button>
              <button
                type="button"
                onClick={() => setDevice("mobile")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                  device === "mobile"
                    ? "bg-[#2563EB] text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                Mobile
              </button>
            </div>

            <a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#2563EB] text-white text-xs font-semibold hover:bg-white hover:text-[#0B0D14] transition shadow-lg"
            >
              Open Live Website
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Demo Image Preview Stage */}
      <main className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-14 space-y-8">
        {/* Header Info */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-blue-400">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 border border-blue-400/30">
                Demo Website
              </span>
              <span>{project.category}</span>
            </div>
            <h1 className="mt-2 font-serif text-4xl sm:text-6xl font-normal tracking-tight">
              {project.name}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-2xl">
              {project.description}
            </p>
          </div>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 bg-white/5 hover:bg-white hover:text-[#0B0D14] text-xs font-semibold transition self-start md:self-auto"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            Request Similar Website
          </Link>
        </motion.div>

        {/* Clickable Full-Resolution Demo Website Image Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center"
        >
          <div
            onClick={openLiveSite}
            role="link"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") openLiveSite();
            }}
            title={`Click to launch ${project.name} live website`}
            className={`group cursor-pointer relative overflow-hidden bg-white border border-white/20 shadow-[0_40px_100px_-20px_rgba(37,99,235,0.4)] transition-all duration-300 ${
              device === "mobile"
                ? "w-[340px] rounded-[42px] border-[6px] border-slate-800"
                : "w-full rounded-3xl"
            }`}
          >
            {/* Browser Bar */}
            {device === "desktop" && (
              <div className="flex items-center justify-between px-4 py-3 bg-[#141720] border-b border-white/10">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-slate-300 max-w-[320px] truncate">
                  <Globe className="w-3 h-3 text-blue-400 shrink-0" />
                  <span className="truncate">{project.live_url}</span>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-blue-400">
                  Click Image to Launch ↗
                </span>
              </div>
            )}

            {/* Demo Website Image (Switches to Real Mobile Screenshot in Mobile Mode) */}
            <div className="relative overflow-hidden bg-slate-900">
              <img
                src={
                  device === "mobile"
                    ? MOBILE_SCREENSHOTS[project.id] || project.thumbnail_url
                    : project.thumbnail_url
                }
                alt={project.name}
                className="w-full h-auto object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
              />

              {/* Hover Call-to-Action Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors duration-300 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-all duration-300 inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#2563EB] text-white text-sm font-bold shadow-2xl">
                  Click to Open Live Website
                  <ExternalLink className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        <p className="text-center text-xs font-mono uppercase tracking-[0.2em] text-slate-400">
          Click anywhere on the demo website image above to launch{" "}
          <span className="text-white">{project.live_url}</span>
        </p>
      </main>
    </div>
  );
}
