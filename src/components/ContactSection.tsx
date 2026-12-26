"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Send,
  CheckCircle2,
  Github,
  Instagram,
  Mail,
  Loader2,
  ArrowUpRight,
  Headset,
  X,
  Copy,
  Check,
  Bell,
} from "lucide-react";
import { DEMO_CATEGORIES, type SiteSettings } from "@/lib/types";

interface ContactSectionProps {
  settings: SiteSettings;
  prefillType?: string;
  prefillNote?: string;
}

interface SubmittedBrief {
  name: string;
  email: string;
  businessName: string;
  websiteType: string;
  budgetRange: string;
  requirements: string;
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
  const [carePopupOpen, setCarePopupOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submittedBrief, setSubmittedBrief] = useState<SubmittedBrief | null>(
    null
  );

  useEffect(() => {
    if (prefillType) setWebsiteType(prefillType);
  }, [prefillType]);

  useEffect(() => {
    if (prefillNote) setRequirements(prefillNote);
  }, [prefillNote]);

  useEffect(() => {
    if (!carePopupOpen) return;
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") setCarePopupOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [carePopupOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(settings.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback ignored if clipboard is unavailable
    }
  };

  const buildMailtoHref = () => {
    const brief = submittedBrief;
    const subject = encodeURIComponent(
      `NEXVORA Project Inquiry — ${brief?.websiteType || "Website"} (${brief?.budgetRange || "Custom Budget"})`
    );
    const body = encodeURIComponent(
      [
        `Hello NEXVORA Web Team,`,
        ``,
        `I just submitted my website inquiry on NEXVORA Web and would like more information and to discuss my project & budget.`,
        ``,
        `Name: ${brief?.name || ""}`,
        `Business / Brand: ${brief?.businessName || "N/A"}`,
        `Website Type: ${brief?.websiteType || ""}`,
        `Selected Budget: ${brief?.budgetRange || ""}`,
        `Requirements: ${brief?.requirements || "Please share more details and next steps."}`,
        ``,
        `Thank you!`,
      ].join("\n")
    );
    return `mailto:${settings.email}?subject=${subject}&body=${body}`;
  };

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
      setSubmittedBrief({
        name: name.trim(),
        email: email.trim(),
        businessName: businessName.trim(),
        websiteType,
        budgetRange,
        requirements: requirements.trim(),
      });
      setSubmitted(true);
      setCarePopupOpen(true);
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
                  onClick={() => setCarePopupOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#111216] text-xs font-bold hover:bg-[#111216] hover:text-white transition shadow-lg"
                >
                  <Headset className="w-4 h-4" />
                  Customer Care Center
                </button>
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
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111216]/80 text-white border border-white/25 text-xs font-semibold hover:bg-white hover:text-[#111216] transition"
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

      {/* NEXVORA Customer Care Center Popup */}
      <AnimatePresence>
        {carePopupOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCarePopupOpen(false)}
            className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="nexvora-care-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl bg-white text-[#111216] shadow-[0_32px_90px_-15px_rgba(0,0,0,0.55)] border border-black/10 overflow-hidden"
            >
              {/* Top Royal Blue Banner */}
              <div className="bg-gradient-to-r from-[#111216] via-[#1739C6] to-[#2456F5] px-6 py-5 text-white flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                    <Headset className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-blue-200">
                      NEXVORA Customer Care Center
                    </p>
                    <p className="text-sm font-semibold text-white">
                      Inquiry Confirmation & Direct Support
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setCarePopupOpen(false)}
                  aria-label="Close Customer Care Center"
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-7 space-y-5">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Message Received Successfully
                  </div>
                  <h3
                    id="nexvora-care-title"
                    className="font-serif text-2xl sm:text-3xl text-[#111216] leading-tight"
                  >
                    Thank you,{" "}
                    <span className="italic text-[#2456F5]">
                      {submittedBrief?.name || "Valued Client"}!
                    </span>
                  </h3>
                  <p className="text-sm text-[#4B505C] leading-relaxed">
                    Thank you for contacting <strong>NEXVORA Web</strong>! Your
                    inquiry has been sent to our team. For{" "}
                    <strong>better project information, faster assistance</strong>
                    , and to finalize your{" "}
                    <strong>exact budget &amp; custom requirements</strong>,
                    please send us a direct email right now:
                  </p>
                </div>

                {/* Email Highlight Card */}
                <div className="rounded-2xl bg-[#F4F6FB] border border-[#2456F5]/20 p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-[#2456F5] text-white flex items-center justify-center shrink-0">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-mono uppercase tracking-wider text-[#646A78]">
                          Official Support Email
                        </p>
                        <p className="text-sm font-bold text-[#111216] truncate">
                          {settings.email}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-black/15 text-xs font-semibold text-[#111216] hover:bg-[#111216] hover:text-white transition"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy Email
                        </>
                      )}
                    </button>
                  </div>

                  {submittedBrief && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-black/10 text-xs">
                      <div className="rounded-xl bg-white px-3 py-2 border border-black/5">
                        <span className="block text-[10px] font-mono uppercase tracking-wider text-[#7A808E]">
                          Website Type
                        </span>
                        <span className="font-semibold text-[#111216]">
                          {submittedBrief.websiteType}
                        </span>
                      </div>
                      <div className="rounded-xl bg-white px-3 py-2 border border-black/5">
                        <span className="block text-[10px] font-mono uppercase tracking-wider text-[#7A808E]">
                          Your Budget
                        </span>
                        <span className="font-semibold text-[#111216]">
                          {submittedBrief.budgetRange}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Live Bell Notice */}
                <div className="flex items-start gap-2.5 rounded-2xl bg-blue-50/70 border border-blue-200/70 px-4 py-3 text-xs text-[#2B3654]">
                  <Bell className="w-4 h-4 text-[#2456F5] shrink-0 mt-0.5" />
                  <p>
                    You can also check the{" "}
                    <strong>Notification Bell (top bar)</strong> anytime for
                    live replies from our NEXVORA Admin team.
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <a
                    href={buildMailtoHref()}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#2456F5] text-white text-xs font-bold hover:bg-[#111216] transition shadow-lg"
                  >
                    <Mail className="w-4 h-4" />
                    Send Email Now
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setCarePopupOpen(false)}
                    className="px-6 py-3.5 rounded-full bg-[#F2F3F7] text-[#111216] text-xs font-semibold hover:bg-[#E4E7F0] transition"
                  >
                    Done
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
