"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  CheckCircle2,
  Github,
  Instagram,
  Mail,
  Loader2,
  ArrowUpRight,
} from "lucide-react";
import { DEMO_CATEGORIES, type SiteSettings } from "@/lib/types";

interface ContactSectionProps {
  settings: SiteSettings;
  prefillType?: string;
  prefillNote?: string;
}

const BUDGET_RANGES = [
  "₹10,000 ($120) — Basic Starter (Starting Price)",
  "₹25,000 ($157.58) — Growth Website",
  "₹45,000 ($283.64) — Animation & UI/UX (Most Selling)",
  "₹65,000 ($409.71) — Professional Website",
  "₹1,00,000 ($630.32) — Premium High-End UI/UX",
  "Custom / Let's Discuss",
];

export function ContactSection({
  settings,
  prefillType,
  prefillNote,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [websiteType, setWebsiteType] = useState<string>(DEMO_CATEGORIES[0]);
  const [budgetRange, setBudgetRange] = useState<string>(BUDGET_RANGES[2]);
  const [requirements, setRequirements] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (prefillType) setWebsiteType(prefillType);
  }, [prefillType]);

  useEffect(() => {
    if (prefillNote) setRequirements(prefillNote);
  }, [prefillNote]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          business_name: businessName,
          website_type: websiteType,
          budget_range: budgetRange,
          requirements,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not submit inquiry");
      if (typeof window !== "undefined") {
        localStorage.setItem("nexvora_client_email", email.trim().toLowerCase());
        window.dispatchEvent(new Event("nexvora:inquiry-submitted"));
      }
      setSubmitted(true);
      setName("");
      setEmail("");
      setBusinessName("");
      setRequirements("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 royal-blue-stage text-white">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-serif text-5xl sm:text-7xl lg:text-[84px] font-normal tracking-[-0.02em] leading-[0.98]">
            Launch your <em className="italic">website.</em>
          </h2>
          <p className="text-sm sm:text-base text-blue-100/85 max-w-md mx-auto">
            Tell us about your project and we’ll respond via email with a
            tailored timeline and quote.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-6 sm:p-10 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.35)]"
        >
          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-white/15 text-white flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-3xl">Project Inquiry Received!</h3>
              <p className="text-sm text-blue-100 max-w-md mx-auto">
                Your brief has been saved. We’ll reply shortly to your email
                from <strong>{settings.email}</strong>.
              </p>
              <div className="pt-3 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3 rounded-full border border-white/35 text-xs font-semibold hover:bg-white/15"
                >
                  Send Another Brief
                </button>
                <a
                  href={settings.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#111216] text-xs font-semibold hover:bg-[#111216] hover:text-white transition"
                >
                  <Github className="w-4 h-4" />
                  Follow on GitHub
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="lead-name" className="block text-[11px] font-mono uppercase tracking-wider text-blue-100/80 mb-1.5">
                    Name *
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/15 border border-white/25 text-sm text-white placeholder:text-blue-100/55 focus:outline-none focus:bg-white/20 focus:border-white"
                  />
                </div>
                <div>
                  <label htmlFor="lead-email" className="block text-[11px] font-mono uppercase tracking-wider text-blue-100/80 mb-1.5">
                    Email *
                  </label>
                  <input
                    id="lead-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/15 border border-white/25 text-sm text-white placeholder:text-blue-100/55 focus:outline-none focus:bg-white/20 focus:border-white"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="lead-business" className="block text-[11px] font-mono uppercase tracking-wider text-blue-100/80 mb-1.5">
                  Business / Brand Name
                </label>
                <input
                  id="lead-business"
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Brand or Startup name"
                  className="w-full px-4 py-3.5 rounded-xl bg-white/15 border border-white/25 text-sm text-white placeholder:text-blue-100/55 focus:outline-none focus:bg-white/20 focus:border-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="lead-type" className="block text-[11px] font-mono uppercase tracking-wider text-blue-100/80 mb-1.5">
                    Website Type *
                  </label>
                  <select
                    id="lead-type"
                    value={websiteType}
                    onChange={(e) => setWebsiteType(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/15 border border-white/25 text-sm text-white focus:outline-none focus:bg-white/20 focus:border-white"
                  >
                    {DEMO_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat} className="text-black">
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="lead-budget" className="block text-[11px] font-mono uppercase tracking-wider text-blue-100/80 mb-1.5">
                    Budget Package
                  </label>
                  <select
                    id="lead-budget"
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-white/15 border border-white/25 text-sm text-white focus:outline-none focus:bg-white/20 focus:border-white"
                  >
                    {BUDGET_RANGES.map((b) => (
                      <option key={b} value={b} className="text-black">
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="lead-requirements" className="block text-[11px] font-mono uppercase tracking-wider text-blue-100/80 mb-1.5">
                  What are we building?
                </label>
                <textarea
                  id="lead-requirements"
                  rows={4}
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  placeholder="Share your goals, reference websites, or features needed..."
                  className="w-full px-4 py-3.5 rounded-xl bg-white/15 border border-white/25 text-sm text-white placeholder:text-blue-100/55 focus:outline-none focus:bg-white/20 focus:border-white resize-none"
                />
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-red-500/20 border border-red-300/40 text-xs text-white">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 py-4 rounded-full bg-white text-[#111216] text-sm font-bold hover:bg-[#111216] hover:text-white transition-all duration-300 shadow-xl disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending Brief...
                  </>
                ) : (
                  <>
                    Submit Inquiry
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>

        {/* Direct Email & Prominent GitHub Follow Row */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs">
          <a
            href={`mailto:${settings.email}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/12 border border-white/25 text-white hover:bg-white hover:text-[#111216] transition font-medium"
          >
            <Mail className="w-4 h-4" />
            {settings.email}
          </a>
          <a
            href={settings.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111216] text-white border border-white/20 hover:bg-white hover:text-[#111216] transition font-semibold shadow-lg"
          >
            <Github className="w-4 h-4" />
            Follow @kaustubhtec-cmd on GitHub
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href={settings.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 border border-white/20 text-blue-100 hover:bg-white hover:text-[#111216] transition"
          >
            <Instagram className="w-4 h-4" />
            Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
