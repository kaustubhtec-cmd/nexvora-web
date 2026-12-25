"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Check,
  ArrowUpRight,
  Clock,
  FileCode2,
  Smartphone,
  Palette,
  Sparkles,
  Server,
} from "lucide-react";
import type { PricingPackage } from "@/lib/types";

interface PricingSectionProps {
  packages: PricingPackage[];
  onSelectPackage: (pkg: PricingPackage) => void;
}

export function PricingSection({
  packages,
  onSelectPackage,
}: PricingSectionProps) {
  return (
    <section id="pricing" className="relative py-24 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-[#0066FF] mb-3">
            <span className="w-6 h-[1.5px] bg-[#0066FF]" />
            Transparent Investment
            <span className="w-6 h-[1.5px] bg-[#0066FF]" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-[#0A0C10]">
            Website Packages Built for ROI
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg">
            Choose a package tailored to your growth stage, or request a
            custom-scoped quote for enterprise requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 items-stretch">
          {packages.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                pkg.highlighted
                  ? "bg-[#0A0C10] text-white border border-[#0A0C10] shadow-[0_30px_70px_-20px_rgba(0,102,255,0.32)] lg:-translate-y-2"
                  : "glass-card glass-card-hover text-[#0A0C10]"
              }`}
            >
              {pkg.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1 rounded-full bg-[#0066FF] text-white text-[11px] font-mono uppercase tracking-[0.2em] shadow-lg">
                  Most Selling
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold">{pkg.name}</h3>
                  <span
                    className={`text-xs font-mono px-2.5 py-1 rounded-full ${
                      pkg.highlighted
                        ? "bg-white/10 text-blue-300"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>

                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    pkg.highlighted ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {pkg.tagline}
                </p>

                <div className="mt-6 pb-6 border-b border-current/10">
                  <div className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
                    {pkg.price}
                  </div>
                  <div
                    className={`mt-1 text-xs font-mono uppercase tracking-wider ${
                      pkg.highlighted ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {pkg.billing_note}
                  </div>
                </div>

                {/* Core Structured Specs */}
                <dl className="mt-6 space-y-3 text-sm">
                  <SpecRow
                    icon={FileCode2}
                    label="Pages"
                    value={pkg.pages}
                    dark={pkg.highlighted}
                  />
                  <SpecRow
                    icon={Smartphone}
                    label="Responsive"
                    value={pkg.responsive_design}
                    dark={pkg.highlighted}
                  />
                  <SpecRow
                    icon={Palette}
                    label="Branding"
                    value={pkg.custom_branding}
                    dark={pkg.highlighted}
                  />
                  <SpecRow
                    icon={Sparkles}
                    label="Animations"
                    value={pkg.animations}
                    dark={pkg.highlighted}
                  />
                  <SpecRow
                    icon={Server}
                    label="Hosting"
                    value={pkg.hosting_setup}
                    dark={pkg.highlighted}
                  />
                  <SpecRow
                    icon={Clock}
                    label="Delivery"
                    value={pkg.delivery_estimate}
                    dark={pkg.highlighted}
                  />
                </dl>

                {/* Extra Features */}
                {pkg.features.length > 0 && (
                  <ul className="mt-6 pt-5 border-t border-current/10 space-y-2.5">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm"
                      >
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            pkg.highlighted ? "text-[#3B82F6]" : "text-[#0066FF]"
                          }`}
                        />
                        <span
                          className={
                            pkg.highlighted ? "text-slate-200" : "text-slate-600"
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <button
                type="button"
                onClick={() => onSelectPackage(pkg)}
                className={`mt-8 w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full text-sm font-semibold transition-all duration-300 ${
                  pkg.highlighted
                    ? "bg-[#0066FF] text-white hover:bg-white hover:text-[#0A0C10]"
                    : "bg-[#0A0C10] text-white hover:bg-[#0066FF]"
                }`}
              >
                Get a Quote
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SpecRow({
  icon: Icon,
  label,
  value,
  dark,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  dark: boolean;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon
        className={`w-4 h-4 mt-0.5 shrink-0 ${
          dark ? "text-[#3B82F6]" : "text-[#0066FF]"
        }`}
      />
      <div className="flex-1">
        <dt
          className={`text-[11px] font-mono uppercase tracking-wider ${
            dark ? "text-slate-400" : "text-slate-500"
          }`}
        >
          {label}
        </dt>
        <dd className={`font-medium ${dark ? "text-white" : "text-[#0A0C10]"}`}>
          {value}
        </dd>
      </div>
    </div>
  );
}
