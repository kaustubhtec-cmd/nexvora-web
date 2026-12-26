"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Building2,
  UserSquare2,
  PenTool,
  Code2,
  Megaphone,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const SERVICES = [
  {
    title: "Web Development for Business or Startup",
    description:
      "Authority-building business and startup websites engineered for speed, brand positioning, and measurable lead generation.",
    icon: Building2,
    tag: "BUSINESS & STARTUP",
  },
  {
    title: "Portfolio Website",
    description:
      "Editorial, gallery-grade portfolio websites for founders, creators, designers, and personal brands that demand attention.",
    icon: UserSquare2,
    tag: "PORTFOLIO",
  },
  {
    title: "UI/UX Designing",
    description:
      "Systematic visual design, luxury art direction, and intuitive user journeys crafted for clarity and high conversion.",
    icon: PenTool,
    tag: "UI / UX DESIGN",
  },
  {
    title: "Custom Web Developing",
    description:
      "Tailor-made full-stack websites, custom dashboards, interactive filters, and bespoke business logic built from scratch.",
    icon: Code2,
    tag: "CUSTOM CODE",
  },
  {
    title: "Advertisement Website",
    description:
      "High-converting product launch, brand campaign, and advertisement landing pages built to maximize ad ROI.",
    icon: Megaphone,
    tag: "ADVERTISEMENT",
  },
  {
    title: "Website Animation",
    description:
      "Cinematic scroll choreography, smooth micro-interactions, and 3D motion effects that elevate brand perception.",
    icon: Sparkles,
    tag: "ANIMATION",
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative py-24 lg:py-28 bg-white border-b border-slate-900/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Swiss Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 border-b border-slate-900/15">
          <div className="lg:col-span-4">
            <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#0066FF] font-semibold">
              // Our Services
            </span>
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#0A0C10]">
              Engineered for Brands That Refuse to Blend In.
            </h2>
          </div>
        </div>

        {/* Hairline Architectural 3x2 Swiss Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-l border-slate-900/12">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="group relative p-8 border-r border-b border-slate-900/12 bg-white hover:bg-[#0A0C10] hover:text-white transition-colors duration-300 flex flex-col justify-between min-h-[270px]"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl border border-slate-900/15 group-hover:border-white/20 bg-slate-50 group-hover:bg-[#0066FF] text-[#0A0C10] group-hover:text-white flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5" strokeWidth={1.65} />
                    </div>
                    <span className="font-mono text-xs text-slate-400 group-hover:text-blue-400">
                      0{idx + 1}
                    </span>
                  </div>

                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#0066FF] group-hover:text-blue-400">
                    {service.tag}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-bold leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 group-hover:text-slate-300 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-900/10 group-hover:border-white/15 flex items-center justify-between">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A0C10] group-hover:text-white"
                  >
                    Request Service
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#0066FF] group-hover:text-blue-400" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* NEXVORA.Web — Beyond Websites. Beyond Limits. / Our Difference Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.45 }}
          className="mt-14 rounded-3xl border border-slate-900/12 bg-[#FAFAFA] p-8 sm:p-10 shadow-[0_20px_60px_-24px_rgba(15,23,42,0.12)]"
        >
          <div className="pb-6 border-b border-slate-900/10">
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0A0C10]">
              NEXVORA.Web
            </h3>
            <p className="mt-1.5 font-display text-lg sm:text-xl font-bold uppercase tracking-[0.04em] text-[#0066FF]">
              BEYOND WEBSITES. BEYOND LIMITS.
            </p>
            <p className="mt-2 text-sm sm:text-base text-slate-600 font-medium">
              AI &bull; Technology &bull; Web Development &bull; Innovation
            </p>
          </div>

          <div className="pt-6">
            <h4 className="font-display text-base sm:text-lg font-bold text-[#0A0C10]">
              Our difference
            </h4>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-2.5 gap-x-6 text-sm sm:text-base text-slate-800">
              {[
                "AI-powered business solutions",
                "Modern website experiences",
                "Custom digital products",
                "Creative technology",
                "Business-focused innovation",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0A0C10] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
