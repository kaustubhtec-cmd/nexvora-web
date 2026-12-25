"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Crown, Wand2, Download, Check, ArrowUpRight } from "lucide-react";

export function NexvoraLogoPromoSection() {
  return (
    <section
      id="nexvora-logo"
      className="relative py-24 lg:py-32 bg-[#090A0F] text-white border-y border-white/10 overflow-hidden"
    >
      {/* Subtle Blue Radial Glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[360px] rounded-full bg-[#2563EB]/20 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Pitch */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563EB]/15 border border-[#60A5FA]/35 text-[11px] font-mono uppercase tracking-[0.2em] text-[#60A5FA] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              New AI Tool · NEXVORA.Logo
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.03] tracking-[-0.02em]">
              Create a luxury brand logo with{" "}
              <em className="italic text-[#60A5FA]">AI in seconds.</em>
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Try <strong className="text-white">NEXVORA STUDIO</strong> — our Canva-level
              AI Logo &amp; Design Studio. Start free with 3 daily AI generations
              (NEXVORA N watermark added behind downloaded logo), or subscribe to{" "}
              <strong className="text-amber-300">Pro for ₹1,000 / 2 Months ($12 USD)</strong>{" "}
              to unlock our <strong className="text-white">1,080+ Editable Logo Library</strong>,
              unlimited AI, and zero-watermark 2K HD &amp; Vector SVG exports.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/logo"
                className="group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white text-[#090A0F] text-sm font-bold hover:bg-[#2563EB] hover:text-white transition shadow-xl"
              >
                <Wand2 className="w-4 h-4" />
                Open NEXVORA.Logo Studio
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <a
                href="https://kaustubhtec-cmd.github.io/nexvora-logo/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white text-sm font-semibold hover:bg-white/20 transition"
              >
                Standalone Website ↗
              </a>
            </div>
          </div>

          {/* Right: Free vs Pro Feature Comparison Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            {/* Simple Free Card */}
            <div className="rounded-3xl bg-white/[0.04] border border-white/12 p-6 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Simple Free
                </span>
                <div className="font-display text-3xl font-bold mt-2">
                  ₹0 <span className="text-xs font-normal text-slate-400">/ Free</span>
                </div>
                <ul className="mt-5 space-y-2.5 text-xs text-slate-300">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#60A5FA]" />3 Free AI Generations / Day
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#60A5FA]" />Instant PNG Logo Download
                  </li>
                  <li className="flex items-center gap-2">
                    <Download className="w-4 h-4 text-slate-400" />Includes NEXVORA Watermark
                  </li>
                </ul>
              </div>
              <Link
                href="/logo"
                className="mt-6 w-full py-3 rounded-full border border-white/25 text-center text-xs font-semibold hover:bg-white hover:text-[#090A0F] transition"
              >
                Try Free Now
              </Link>
            </div>

            {/* Premium Paid Card */}
            <div className="rounded-3xl bg-gradient-to-br from-[#2563EB]/30 via-[#111528] to-[#090A0F] border border-[#60A5FA]/50 p-6 flex flex-col justify-between shadow-[0_24px_60px_-15px_rgba(37,99,235,0.45)]">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold">
                    NEXVORA.Logo Pro
                  </span>
                  <Crown className="w-4 h-4 text-amber-300" />
                </div>
                <div className="font-display text-3xl font-bold mt-2">
                  ₹1,000{" "}
                  <span className="text-xs font-normal text-blue-200">
                    / 2 Months ($12 USD)
                  </span>
                </div>
                <ul className="mt-5 space-y-2.5 text-xs text-blue-100">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />1,080+ Canva-Style Logo Library
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />Unlimited AI Logo Generations
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />100% Zero Watermark · 2K &amp; SVG
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />2K Transparent PNG + Vector SVG
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />All 6 Luxury AI Styles
                  </li>
                </ul>
              </div>
              <Link
                href="/logo"
                className="mt-6 w-full py-3 rounded-full bg-white text-[#090A0F] text-center text-xs font-bold hover:bg-amber-300 transition"
              >
                Unlock Pro — ₹1,000 ($12)
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
