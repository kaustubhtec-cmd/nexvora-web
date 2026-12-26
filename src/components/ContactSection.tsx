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
  Download,
  Image as ImageIcon,
} from "lucide-react";
import { DEMO_CATEGORIES, type SiteSettings } from "@/lib/types";
import {
  buildFormalLetterText,
  buildGmailComposeUrl,
  buildMailtoUrl,
  copyImageBlobToClipboard,
  generateInquiryLetterPng,
} from "@/lib/inquiry-letter-image";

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
  const [copiedLetter, setCopiedLetter] = useState(false);
  const [pasteNotice, setPasteNotice] = useState<string | null>(null);
  const [letterDataUrl, setLetterDataUrl] = useState<string | null>(null);
  const [letterBlob, setLetterBlob] = useState<Blob | null>(null);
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

  const getLetterPayload = (brief: SubmittedBrief) => ({
    name: brief.name,
    email: brief.email,
    businessName: brief.businessName,
    websiteType: brief.websiteType,
    budgetRange: brief.budgetRange,
    requirements: brief.requirements,
    toEmail: settings.email,
    mode: "client_to_admin" as const,
  });

  const handleCopyLetterImage = async (): Promise<boolean> => {
    if (!submittedBrief) return false;
    try {
      let blob = letterBlob;
      if (!blob) {
        const gen = await generateInquiryLetterPng(getLetterPayload(submittedBrief));
        blob = gen.blob;
        setLetterDataUrl(gen.dataUrl);
        setLetterBlob(gen.blob);
      }
      const ok = await copyImageBlobToClipboard(blob);
      if (ok) {
        setCopiedLetter(true);
        setPasteNotice(
          "Inquiry Letter Image copied! Press Ctrl+V (Paste) inside your email."
        );
        setTimeout(() => setCopiedLetter(false), 2600);
        return true;
      }
      // Fallback: copy formal letter text if browser blocks image clipboard
      await navigator.clipboard.writeText(
        buildFormalLetterText(getLetterPayload(submittedBrief))
      );
      setCopiedLetter(true);
      setPasteNotice("Formal inquiry letter copied to clipboard!");
      setTimeout(() => setCopiedLetter(false), 2600);
      return true;
    } catch {
      return false;
    }
  };

  const handleDownloadLetter = () => {
    if (!letterDataUrl) return;
    const a = document.createElement("a");
    a.href = letterDataUrl;
    a.download = `NEXVORA-Inquiry-Letter-${(submittedBrief?.name || "Client")
      .replace(/[^a-zA-Z0-9]+/g, "-")
      .slice(0, 24)}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const handleOpenMailWithLetter = async (provider: "gmail" | "mailto") => {
    if (!submittedBrief) return;
    await handleCopyLetterImage();
    const payload = getLetterPayload(submittedBrief);
    const subject = `NEXVORA Project Inquiry Letter — ${submittedBrief.websiteType} (${submittedBrief.budgetRange})`;
    const body = buildFormalLetterText(payload);
    if (provider === "gmail") {
      const url = buildGmailComposeUrl({
        to: settings.email,
        subject,
        body,
      });
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      const url = buildMailtoUrl({
        to: settings.email,
        subject,
        body,
      });
      window.location.href = url;
    }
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
      const briefSnapshot: SubmittedBrief = {
        name: name.trim(),
        email: email.trim(),
        businessName: businessName.trim(),
        websiteType,
        budgetRange,
        requirements: requirements.trim(),
      };
      setSubmittedBrief(briefSnapshot);
      setPasteNotice(null);
      setSubmitted(true);
      setCarePopupOpen(true);

      // Generate official Inquiry Letter Image (PNG) immediately
      try {
        const generated = await generateInquiryLetterPng({
          ...briefSnapshot,
          toEmail: settings.email,
          mode: "client_to_admin",
        });
        setLetterDataUrl(generated.dataUrl);
        setLetterBlob(generated.blob);
      } catch (imgErr) {
        console.error("Letter image generation warning:", imgErr);
      }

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
              className="relative w-full max-w-2xl max-h-[92vh] flex flex-col rounded-3xl bg-white text-[#111216] shadow-[0_32px_90px_-15px_rgba(0,0,0,0.55)] border border-black/10 overflow-hidden"
            >
              {/* Top Royal Blue Banner */}
              <div className="bg-gradient-to-r from-[#111216] via-[#1739C6] to-[#2456F5] px-6 py-4 text-white flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                    <Headset className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-blue-200">
                      NEXVORA Customer Care Center
                    </p>
                    <p className="text-sm font-semibold text-white">
                      Official Inquiry Letter &amp; Direct Support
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

              {/* Scrollable Body */}
              <div className="p-5 sm:p-6 space-y-4 overflow-y-auto">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Saved to NEXVORA Admin &amp; Ready to Mail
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
                  <p className="text-xs sm:text-sm text-[#4B505C] leading-relaxed">
                    Your inquiry is saved in our system. We generated your{" "}
                    <strong>Official Inquiry Letter Image</strong> below — click{" "}
                    <strong>Open Gmail / Mail</strong> to auto-copy the letter
                    image and open your email with{" "}
                    <strong>To: {settings.email}</strong> already filled in,
                    then simply press <strong>Ctrl+V (Paste)</strong> to send!
                  </p>
                </div>

                {/* Official Inquiry Letter Image Preview */}
                {letterDataUrl && (
                  <div className="rounded-2xl bg-[#F4F6FB] border border-[#2456F5]/20 p-3.5 space-y-3">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#2456F5] font-semibold">
                        <ImageIcon className="w-3.5 h-3.5" />
                        Your Inquiry Letter Image (PNG)
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleCopyLetterImage}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111216] text-white text-[11px] font-semibold hover:bg-[#2456F5] transition"
                        >
                          {copiedLetter ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              Letter Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              Copy Letter Image
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={handleDownloadLetter}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-black/15 text-[#111216] text-[11px] font-semibold hover:bg-black/5 transition"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Download PNG
                        </button>
                      </div>
                    </div>

                    <div className="rounded-xl overflow-hidden border border-black/10 bg-white max-h-[260px] overflow-y-auto shadow-inner">
                      <img
                        src={letterDataUrl}
                        alt="NEXVORA Official Project Inquiry Letter"
                        className="w-full h-auto block"
                      />
                    </div>
                  </div>
                )}

                {pasteNotice && (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs font-semibold text-emerald-800 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    {pasteNotice}
                  </div>
                )}

                {/* Official Support Email Row */}
                <div className="rounded-2xl bg-[#F8FAFC] border border-black/10 px-4 py-3 flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-xl bg-[#2456F5] text-white flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[#646A78]">
                        To (NEXVORA Official Email)
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-[#111216] truncate">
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

                {/* Live Bell Notice */}
                <div className="flex items-start gap-2.5 rounded-2xl bg-blue-50/70 border border-blue-200/70 px-4 py-2.5 text-xs text-[#2B3654]">
                  <Bell className="w-4 h-4 text-[#2456F5] shrink-0 mt-0.5" />
                  <p>
                    You can also check the{" "}
                    <strong>Notification Bell (top bar)</strong> anytime for
                    live replies from our NEXVORA Admin team.
                  </p>
                </div>

                {/* Primary Actions */}
                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => handleOpenMailWithLetter("gmail")}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#2456F5] text-white text-xs font-bold hover:bg-[#111216] transition shadow-lg"
                  >
                    <Mail className="w-4 h-4" />
                    Open Gmail &amp; Auto-Copy Letter
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenMailWithLetter("mailto")}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#111216] text-white text-xs font-semibold hover:bg-[#2456F5] transition"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Mail App
                  </button>
                  <button
                    type="button"
                    onClick={() => setCarePopupOpen(false)}
                    className="px-5 py-3.5 rounded-full bg-[#F2F3F7] text-[#111216] text-xs font-semibold hover:bg-[#E4E7F0] transition"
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
