"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Zap, Layers3, Globe2 } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="relative bg-white overflow-hidden">
      {/* 1. Full-Bleed Electric-Blue Statement Band */}
      <div className="relative bg-[#0066FF] text-white py-20 sm:py-28 px-5 sm:px-6 lg:px-8 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.35) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
          aria-hidden="true"
        />
        <div className="relative max-w-5xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.26em] text-blue-100">
            // About NEXVORA Web
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="font-display text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.03em] leading-[1.08]"
          >
            We build websites with flair and futuristic precision. Trusted by
            brands who prize craft, speed, and conversion.
          </motion.h2>
          <div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#0A0C10] text-white text-sm font-semibold hover:bg-white hover:text-[#0A0C10] transition-colors shadow-xl"
            >
              Start Your Project
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* 2. Swiss Geometric Ring Pull-Quote + Clean Mission & Vision Split */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-24 lg:py-28 border-x border-slate-900/[0.06]">
        {/* Pull-Quote Ring */}
        <div className="relative flex flex-col items-center justify-center py-12 sm:py-16 mb-16 border-b border-slate-900/12">
          <div className="relative flex items-center justify-center">
            <div
              className="w-40 h-40 sm:w-52 sm:h-52 rounded-full border-[10px] sm:border-[12px] border-[#0066FF]/90"
              aria-hidden="true"
            />
            <blockquote className="absolute w-[310px] sm:w-[620px] text-center font-display text-xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.02em] text-[#0A0C10] uppercase leading-tight">
              “Design Is Understanding Before Execution.”
            </blockquote>
          </div>
          <span className="mt-8 text-[11px] font-mono uppercase tracking-[0.26em] text-slate-400">
            NEXVORA DESIGN PHILOSOPHY · 2026
          </span>
        </div>

        {/* Clean 2-Column Mission & Vision Swiss Editorial Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 max-w-5xl mx-auto">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-[#0066FF] text-white flex items-center justify-center font-mono text-xs font-bold">
                01
              </span>
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#0A0C10]">
                Mission
              </h3>
            </div>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              NEXVORA Web creates modern, premium, and business-focused digital
              experiences for entrepreneurs, startups, fashion showrooms,
              universities, real estate builders, and ambitious brands — turning
              visitors into loyal customers.
            </p>
            <div className="pt-2 space-y-2 text-xs font-mono text-slate-500">
              <div className="flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-[#0066FF]" />
                Sub-second Core Web Vitals
              </div>
              <div className="flex items-center gap-2">
                <Layers3 className="w-3.5 h-3.5 text-[#0066FF]" />
                Bespoke Swiss-Modernist Art Direction
              </div>
            </div>
          </div>

          <div className="space-y-4 md:border-l md:border-slate-900/10 md:pl-12">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-[#0A0C10] text-white flex items-center justify-center font-mono text-xs font-bold">
                02
              </span>
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#0A0C10]">
                Vision
              </h3>
            </div>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              To set the global benchmark for independent web agencies —
              combining interactive demo marketplaces, luxury motion systems,
              and code-free admin control for every client we launch.
            </p>
            <div className="pt-2 space-y-2 text-xs font-mono text-slate-500">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0066FF]" />
                Private Admin Dashboard Ownership
              </div>
              <div className="flex items-center gap-2">
                <Globe2 className="w-3.5 h-3.5 text-[#0066FF]" />
                International Agency Craftsmanship
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
