"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Download,
  Crown,
  Lock,
  Check,
  Wand2,
  RefreshCw,
  ArrowLeft,
  ShieldCheck,
  X,
  KeyRound,
} from "lucide-react";

type LogoStyle =
  | "circuit"
  | "monogram"
  | "geometric"
  | "crest"
  | "prism"
  | "orbit";

interface LogoPalette {
  name: string;
  primary: string;
  accent: string;
  bg: string;
  text: string;
}

const PALETTES: LogoPalette[] = [
  { name: "Electric Cobalt", primary: "#0A0C10", accent: "#2563EB", bg: "#FFFFFF", text: "#0A0C10" },
  { name: "Obsidian Gold", primary: "#FACC15", accent: "#D4A373", bg: "#0B0D14", text: "#FFFFFF" },
  { name: "Royal Crimson", primary: "#8E1128", accent: "#F59E0B", bg: "#FAF8F5", text: "#181512" },
  { name: "Cyber Cyan", primary: "#06B6D4", accent: "#3B82F6", bg: "#090A0F", text: "#FFFFFF" },
  { name: "Emerald Luxe", primary: "#059669", accent: "#10B981", bg: "#0B1210", text: "#FFFFFF" },
  { name: "Monochrome Swiss", primary: "#111216", accent: "#64748B", bg: "#F5F5F3", text: "#111216" },
];

const STYLES: { id: LogoStyle; label: string; desc: string; pro?: boolean }[] = [
  { id: "circuit", label: "Futuristic Circuit", desc: "Tech lines & nodes" },
  { id: "monogram", label: "Luxury Monogram", desc: "Editorial initials" },
  { id: "geometric", label: "Minimal Geometric", desc: "Clean modern shapes" },
  { id: "orbit", label: "Orbital Ring", desc: "Dynamic 3D arc", pro: true },
  { id: "crest", label: "Royal Crest", desc: "Laurel & emblem", pro: true },
  { id: "prism", label: "3D Gradient Prism", desc: "Faceted luxury mark", pro: true },
];

const INDUSTRIES = [
  "Tech & AI Startup",
  "Fashion & Clothing",
  "Luxury Perfumes & Beauty",
  "Real Estate & Construction",
  "University & Education",
  "E-commerce Store",
  "Creative Agency",
  "Fitness & Sports",
];

const FREE_DAILY_LIMIT = 3;
const PRO_UNLOCK_CODES = new Set(["NEXVORA-PRO-2026", "NEXVORA1000", "KAUSTUBH-PRO"]);

interface GeneratedVariant {
  id: string;
  style: LogoStyle;
  layout: "stacked" | "emblem" | "badge" | "horizontal";
  seed: number;
  svgString: string;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildLogoSvg({
  brand,
  tagline,
  style,
  palette,
  layout,
  seed,
  watermarked,
  transparentBg = false,
}: {
  brand: string;
  tagline: string;
  style: LogoStyle;
  palette: LogoPalette;
  layout: GeneratedVariant["layout"];
  seed: number;
  watermarked: boolean;
  transparentBg?: boolean;
}): string {
  const cleanBrand = escapeXml((brand || "NEXVORA").toUpperCase());
  const cleanTag = escapeXml((tagline || "BUILD BEYOND DIGITAL").toUpperCase());
  const initials = escapeXml(
    (brand || "NX")
      .trim()
      .split(/\s+/)
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "N"
  );
  const firstLetter = initials[0] || "N";
  const rot = (seed % 5) * 6 - 12;

  let emblem = "";
  if (style === "circuit") {
    emblem = `
      <g transform="translate(256, 178)">
        <path d="M-92 -28 H-58 L-42 -12 M92 28 H58 L42 12 M68 -62 H86 V-44 M-68 62 H-86 V44" stroke="${palette.primary}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.5"/>
        <circle cx="-92" cy="-28" r="5" fill="${palette.accent}"/>
        <circle cx="92" cy="28" r="5" fill="${palette.primary}"/>
        <rect x="-56" y="-56" width="112" height="112" rx="26" fill="none" stroke="${palette.primary}" stroke-width="5"/>
        <path d="M-24 26 V-26 L24 26 V-26" fill="none" stroke="${palette.primary}" stroke-width="0" opacity="0"/>
        <text x="0" y="20" text-anchor="middle" font-family="Space Grotesk, system-ui, sans-serif" font-weight="800" font-size="56" fill="${palette.primary}">${initials}</text>
        <line x1="-42" y1="40" x2="42" y2="40" stroke="${palette.accent}" stroke-width="4" stroke-linecap="round"/>
      </g>`;
  } else if (style === "monogram") {
    emblem = `
      <g transform="translate(256, 178)">
        <circle cx="0" cy="0" r="68" fill="none" stroke="${palette.primary}" stroke-width="3"/>
        <circle cx="0" cy="0" r="58" fill="none" stroke="${palette.accent}" stroke-width="1.5" stroke-dasharray="6 4"/>
        <text x="0" y="22" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="64" fill="${palette.primary}">${initials}</text>
        <polygon points="0,-78 5,-68 0,-58 -5,-68" fill="${palette.accent}"/>
      </g>`;
  } else if (style === "geometric") {
    emblem = `
      <g transform="translate(256, 178) rotate(${rot})">
        <polygon points="0,-72 64,-36 64,36 0,72 -64,36 -64,-36" fill="none" stroke="${palette.primary}" stroke-width="5"/>
        <polygon points="0,-48 42,-24 42,24 0,48 -42,24 -42,-24" fill="${palette.accent}" opacity="0.18" stroke="${palette.accent}" stroke-width="2.5"/>
        <text x="0" y="18" text-anchor="middle" font-family="Space Grotesk, system-ui, sans-serif" font-weight="800" font-size="48" fill="${palette.primary}" transform="rotate(${-rot})">${firstLetter}</text>
      </g>`;
  } else if (style === "orbit") {
    emblem = `
      <g transform="translate(256, 178)">
        <ellipse cx="0" cy="0" rx="88" ry="38" transform="rotate(-24)" fill="none" stroke="${palette.primary}" stroke-width="4.5"/>
        <ellipse cx="0" cy="0" rx="88" ry="38" transform="rotate(24)" fill="none" stroke="${palette.accent}" stroke-width="2.5" opacity="0.7"/>
        <text x="0" y="21" text-anchor="middle" font-family="Space Grotesk, system-ui, sans-serif" font-weight="800" font-size="60" fill="${palette.primary}">${initials}</text>
        <path d="M68 -48 L73 -35 L86 -30 L73 -25 L68 -12 L63 -25 L50 -30 L63 -35 Z" fill="${palette.accent}"/>
      </g>`;
  } else if (style === "crest") {
    emblem = `
      <g transform="translate(256, 176)">
        <path d="M0 -72 L58 -46 V12 C58 50 28 70 0 82 C-28 70 -58 50 -58 12 V-46 Z" fill="${palette.accent}" fill-opacity="0.12" stroke="${palette.primary}" stroke-width="4.5"/>
        <path d="M-74 22 C-86 -10 -72 -44 -48 -58 M74 22 C86 -10 72 -44 48 -58" fill="none" stroke="${palette.accent}" stroke-width="4" stroke-linecap="round"/>
        <text x="0" y="22" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="56" fill="${palette.primary}">${initials}</text>
        <circle cx="0" cy="-54" r="5" fill="${palette.accent}"/>
      </g>`;
  } else {
    emblem = `
      <g transform="translate(256, 176)">
        <defs>
          <linearGradient id="prismG${seed}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${palette.accent}"/>
            <stop offset="100%" stop-color="${palette.primary}"/>
          </linearGradient>
        </defs>
        <rect x="-54" y="-54" width="108" height="108" rx="28" transform="rotate(45)" fill="url(#prismG${seed})" opacity="0.92"/>
        <rect x="-42" y="-42" width="84" height="84" rx="20" transform="rotate(45)" fill="${palette.bg}" opacity="0.18"/>
        <text x="0" y="19" text-anchor="middle" font-family="Space Grotesk, system-ui, sans-serif" font-weight="800" font-size="52" fill="#FFFFFF">${initials}</text>
      </g>`;
  }

  const textBlock =
    layout === "badge"
      ? `
        <rect x="76" y="294" width="360" height="62" rx="31" fill="${palette.primary}"/>
        <text x="256" y="334" text-anchor="middle" font-family="Space Grotesk, system-ui, sans-serif" font-weight="800" font-size="28" letter-spacing="5" fill="${palette.bg}">${cleanBrand}</text>
        <text x="256" y="388" text-anchor="middle" font-family="monospace" font-size="12" letter-spacing="4" fill="${palette.text}" opacity="0.65">${cleanTag}</text>`
      : layout === "emblem"
      ? `
        <text x="256" y="330" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="38" letter-spacing="6" fill="${palette.text}">${cleanBrand}</text>
        <line x1="166" y1="350" x2="346" y2="350" stroke="${palette.accent}" stroke-width="2"/>
        <text x="256" y="374" text-anchor="middle" font-family="monospace" font-size="11.5" letter-spacing="4" fill="${palette.text}" opacity="0.6">${cleanTag}</text>`
      : `
        <text x="256" y="328" text-anchor="middle" font-family="Space Grotesk, system-ui, sans-serif" font-weight="800" font-size="38" letter-spacing="5" fill="${palette.text}">${cleanBrand}</text>
        <text x="256" y="362" text-anchor="middle" font-family="monospace" font-size="12" letter-spacing="4.5" fill="${palette.accent}">${cleanTag}</text>`;

  const nexvoraNMark = (cx: number, cy: number, scale: number, opacity: number, rot = -18) => `
    <g transform="translate(${cx}, ${cy}) rotate(${rot}) scale(${scale}) translate(-24, -24)" opacity="${opacity}">
      <path d="M4 12H10L13 15M44 36H38L35 33M38 6H42V10" stroke="${palette.text}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.6"/>
      <circle cx="4" cy="12" r="1.9" fill="${palette.accent}"/>
      <circle cx="44" cy="36" r="1.9" fill="${palette.text}"/>
      <ellipse cx="24" cy="24" rx="19" ry="10.5" transform="rotate(-24 24 24)" fill="none" stroke="${palette.text}" stroke-width="1.9"/>
      <path d="M14 33V15L29.5 33V15" fill="none" stroke="${palette.text}" stroke-width="3.8" stroke-linecap="square" stroke-linejoin="miter"/>
      <path d="M16.5 17.5L27 29.8" fill="none" stroke="${palette.accent}" stroke-width="1.9" stroke-linecap="round"/>
      <path d="M39 7L40.2 10.8L44 12L40.2 13.2L39 17L37.8 13.2L34 12L37.8 10.8L39 7Z" fill="${palette.accent}"/>
    </g>`;

  const watermarkLayer = watermarked
    ? `
      ${nexvoraNMark(256, 248, 3.8, 0.22, -14)}
      ${nexvoraNMark(102, 108, 1.55, 0.16, -20)}
      ${nexvoraNMark(410, 392, 1.55, 0.16, -20)}
      <g transform="translate(152, 456)">
        <rect x="0" y="0" width="208" height="32" rx="16" fill="#0A0C10" opacity="0.86"/>
        <g transform="translate(14, 4) scale(0.5)">
          <ellipse cx="24" cy="24" rx="19" ry="10.5" transform="rotate(-24 24 24)" fill="none" stroke="#FFFFFF" stroke-width="2.2"/>
          <path d="M14 33V15L29.5 33V15" fill="none" stroke="#FFFFFF" stroke-width="4.2" stroke-linecap="square"/>
          <path d="M16.5 17.5L27 29.8" fill="none" stroke="#60A5FA" stroke-width="2.2" stroke-linecap="round"/>
        </g>
        <text x="118" y="20" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" letter-spacing="2" fill="#FFFFFF">NEXVORA.LOGO</text>
      </g>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="1024" height="1024">
    ${transparentBg ? "" : `<rect width="512" height="512" rx="40" fill="${palette.bg}"/>`}
    ${emblem}
    ${textBlock}
    ${watermarkLayer}
  </svg>`;
}

export function NexvoraLogoStudioClient() {
  const [brandName, setBrandName] = useState("NEXVORA");
  const [tagline, setTagline] = useState("Build Beyond Digital");
  const [industry, setIndustry] = useState(INDUSTRIES[0]);
  const [style, setStyle] = useState<LogoStyle>("circuit");
  const [paletteIdx, setPaletteIdx] = useState(0);
  const [prompt, setPrompt] = useState("");
  const [variants, setVariants] = useState<GeneratedVariant[]>([]);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [generating, setGenerating] = useState(false);

  // Free limit & Pro state
  const [isPro, setIsPro] = useState(false);
  const [freeUsed, setFreeUsed] = useState(0);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [licenseInput, setLicenseInput] = useState("");
  const [licenseMsg, setLicenseMsg] = useState<string | null>(null);
  const [buyEmail, setBuyEmail] = useState("");
  const [buyName, setBuyName] = useState("");
  const [buySubmitted, setBuySubmitted] = useState(false);

  const palette = PALETTES[paletteIdx];

  useEffect(() => {
    const proSaved = localStorage.getItem("nexvora_logo_pro") === "true";
    setIsPro(proSaved);
    const today = new Date().toISOString().slice(0, 10);
    const storedDay = localStorage.getItem("nexvora_logo_day");
    if (storedDay === today) {
      setFreeUsed(Number(localStorage.getItem("nexvora_logo_used") || "0"));
    } else {
      localStorage.setItem("nexvora_logo_day", today);
      localStorage.setItem("nexvora_logo_used", "0");
      setFreeUsed(0);
    }
  }, []);

  const runGeneration = (consumeCredit = true) => {
    if (consumeCredit && !isPro && freeUsed >= FREE_DAILY_LIMIT) {
      setShowUpgradeModal(true);
      return;
    }

    setGenerating(true);
    setTimeout(() => {
      const layouts: GeneratedVariant["layout"][] = [
        "stacked",
        "emblem",
        "badge",
        "horizontal",
      ];
      const baseSeed = Date.now() % 1000;
      const next: GeneratedVariant[] = layouts.map((layout, idx) => {
        const s = isPro
          ? style
          : STYLES.find((x) => x.id === style)?.pro
          ? "circuit"
          : style;
        const svgString = buildLogoSvg({
          brand: brandName,
          tagline,
          style: s,
          palette,
          layout,
          seed: baseSeed + idx * 7,
          watermarked: !isPro,
        });
        return {
          id: `${s}-${layout}-${baseSeed + idx}`,
          style: s,
          layout,
          seed: baseSeed + idx * 7,
          svgString,
        };
      });

      setVariants(next);
      setSelectedIdx(0);
      setGenerating(false);

      if (consumeCredit && !isPro) {
        const updated = freeUsed + 1;
        setFreeUsed(updated);
        localStorage.setItem("nexvora_logo_used", String(updated));
      }
    }, 450);
  };

  useEffect(() => {
    runGeneration(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPro]);

  const activeVariant = variants[selectedIdx] || variants[0];

  const downloadPng = (transparent = false) => {
    if (!activeVariant) return;
    if (transparent && !isPro) {
      setShowUpgradeModal(true);
      return;
    }
    const svg = buildLogoSvg({
      brand: brandName,
      tagline,
      style: activeVariant.style,
      palette,
      layout: activeVariant.layout,
      seed: activeVariant.seed,
      watermarked: !isPro,
      transparentBg: transparent,
    });

    const size = isPro ? 2048 : 512;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      ctx.drawImage(img, 0, 0, size, size);
      URL.revokeObjectURL(url);
      const a = document.createElement("a");
      a.download = `${(brandName || "nexvora").toLowerCase().replace(/\s+/g, "-")}-${
        isPro ? "pro-hd" : "free-watermarked"
      }.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
    };
    img.src = url;
  };

  const downloadSvg = () => {
    if (!activeVariant) return;
    if (!isPro) {
      setShowUpgradeModal(true);
      return;
    }
    const svg = buildLogoSvg({
      brand: brandName,
      tagline,
      style: activeVariant.style,
      palette,
      layout: activeVariant.layout,
      seed: activeVariant.seed,
      watermarked: false,
      transparentBg: true,
    });
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const a = document.createElement("a");
    a.download = `${(brandName || "nexvora").toLowerCase().replace(/\s+/g, "-")}-vector.svg`;
    a.href = URL.createObjectURL(blob);
    a.click();
  };

  const handleActivateLicense = (e: React.FormEvent) => {
    e.preventDefault();
    const code = licenseInput.trim().toUpperCase();
    if (PRO_UNLOCK_CODES.has(code)) {
      localStorage.setItem("nexvora_logo_pro", "true");
      setIsPro(true);
      setLicenseMsg("NEXVORA.Logo Pro Unlocked! All watermarks removed.");
      setTimeout(() => setShowUpgradeModal(false), 1200);
    } else {
      setLicenseMsg("Invalid license key. Purchase Pro (₹1,000 / $12) to receive your key.");
    }
  };

  const handlePurchaseRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: buyName,
          email: buyEmail,
          business_name: brandName,
          website_type: "NEXVORA.Logo Pro License (₹1,000 / $12 USD)",
          budget_range: "₹1,000 ($12 USD)",
          requirements: `Requesting NEXVORA.Logo Pro unlock key for brand "${brandName}".`,
        }),
      });
      setBuySubmitted(true);
    } catch {
      setBuySubmitted(true);
    }
  };

  const remainingFree = Math.max(0, FREE_DAILY_LIMIT - freeUsed);

  return (
    <div className="min-h-screen bg-[#090A0F] text-white">
      {/* Top Studio Header */}
      <header className="sticky top-0 z-40 bg-[#090A0F]/85 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white hover:text-[#090A0F] text-xs font-semibold transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              NEXVORA.Web
            </Link>
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-[#2563EB] flex items-center justify-center font-display font-bold text-sm">
                N
              </span>
              <div>
                <div className="font-display font-bold text-base leading-none">
                  NEXVORA<span className="text-[#60A5FA]">.Logo</span>
                </div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                  AI Logo Generator Studio
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isPro ? (
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-bold">
                <Crown className="w-3.5 h-3.5" />
                PRO UNLOCKED · NO WATERMARK
              </span>
            ) : (
              <>
                <span className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/5 border border-white/15 text-xs font-mono text-slate-300">
                  Free Left: <strong className="text-white">{remainingFree}/{FREE_DAILY_LIMIT}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setShowUpgradeModal(true)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] text-white text-xs font-bold hover:opacity-90 transition shadow-lg"
                >
                  <Crown className="w-3.5 h-3.5" />
                  Upgrade Pro — ₹1,000 ($12)
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 sm:px-8 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT CONTROLS: AI Brand Builder */}
        <div className="lg:col-span-5 space-y-5 rounded-3xl bg-white/[0.04] border border-white/10 p-6 sm:p-7">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#60A5FA]">
              // AI Logo Prompt Engine
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl mt-1">
              Design your brand logo in seconds.
            </h1>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                Brand Name *
              </label>
              <input
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="e.g. NEXVORA"
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-sm text-white focus:outline-none focus:border-[#60A5FA]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                Tagline (Optional)
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder="e.g. Build Beyond Digital"
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-sm text-white focus:outline-none focus:border-[#60A5FA]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  Industry
                </label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl bg-[#141720] border border-white/15 text-xs sm:text-sm text-white"
                >
                  {INDUSTRIES.map((ind) => (
                    <option key={ind} value={ind}>
                      {ind}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  AI Style Prompt
                </label>
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="minimal luxury tech..."
                  className="w-full px-3.5 py-3 rounded-xl bg-white/10 border border-white/15 text-xs sm:text-sm text-white"
                />
              </div>
            </div>

            {/* Style Selector */}
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                Logo Architecture Style
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {STYLES.map((s) => {
                  const locked = Boolean(s.pro && !isPro);
                  const active = style === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        if (locked) setShowUpgradeModal(true);
                        else setStyle(s.id);
                      }}
                      className={`p-3 rounded-xl border text-left transition ${
                        active
                          ? "bg-[#2563EB] border-[#60A5FA] text-white"
                          : "bg-white/5 border-white/10 text-slate-300 hover:border-white/30"
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span>{s.label}</span>
                        {locked && <Lock className="w-3 h-3 text-amber-300" />}
                      </div>
                      <div className="text-[10px] opacity-70 mt-0.5">{s.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Color Palette Selector */}
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                Luxury Color Palette
              </label>
              <div className="grid grid-cols-3 gap-2">
                {PALETTES.map((p, idx) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => setPaletteIdx(idx)}
                    className={`p-2 rounded-xl border flex items-center gap-2 text-[11px] transition ${
                      paletteIdx === idx
                        ? "border-[#60A5FA] bg-white/15 text-white"
                        : "border-white/10 bg-white/5 text-slate-300"
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-white/30 shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${p.primary}, ${p.accent})`,
                      }}
                    />
                    <span className="truncate">{p.name.split(" ")[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => runGeneration(true)}
              disabled={generating}
              className="w-full py-4 rounded-full bg-white text-[#090A0F] font-bold text-sm hover:bg-[#2563EB] hover:text-white transition flex items-center justify-center gap-2 shadow-xl"
            >
              {generating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Generating AI Logos...
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  Generate 4 AI Logo Concepts
                </>
              )}
            </button>
          </div>
        </div>

        {/* RIGHT STAGE: Live HD Preview + Variants + Download Bar */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Preview Card */}
          <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-6 sm:p-8 flex flex-col items-center">
            <div className="w-full flex items-center justify-between mb-4 text-xs">
              <span className="font-mono uppercase tracking-wider text-slate-400">
                Live AI Studio Preview {!isPro && "· Watermarked Free Mode"}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/10 text-[10px] font-mono">
                {isPro ? "2048px Ultra-HD · Vector SVG" : "512px Free PNG"}
              </span>
            </div>

            {activeVariant && (
              <div
                className="w-full max-w-[380px] aspect-square rounded-3xl overflow-hidden shadow-2xl border border-white/15 bg-white"
                dangerouslySetInnerHTML={{ __html: activeVariant.svgString }}
              />
            )}

            {/* 4 Generated Variants Selector */}
            <div className="mt-6 grid grid-cols-4 gap-3 w-full">
              {variants.map((v, idx) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`aspect-square rounded-2xl overflow-hidden border-2 transition p-1 bg-white/5 ${
                    selectedIdx === idx
                      ? "border-[#60A5FA] scale-[1.03]"
                      : "border-white/10 opacity-75 hover:opacity-100"
                  }`}
                >
                  <div
                    className="w-full h-full rounded-xl overflow-hidden"
                    dangerouslySetInnerHTML={{ __html: v.svgString }}
                  />
                </button>
              ))}
            </div>

            {/* Download Buttons (Both Free & Paid Can Download!) */}
            <div className="mt-6 w-full grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => downloadPng(false)}
                className="py-3.5 px-4 rounded-2xl bg-white text-[#090A0F] text-xs font-bold hover:bg-[#60A5FA] hover:text-white transition flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                {isPro ? "Download 2K PNG" : "Download Free (Watermark)"}
              </button>

              <button
                type="button"
                onClick={() => downloadPng(true)}
                className="py-3.5 px-4 rounded-2xl bg-white/10 border border-white/20 text-white text-xs font-semibold hover:bg-white/20 transition flex items-center justify-center gap-2"
              >
                {!isPro && <Lock className="w-3.5 h-3.5 text-amber-300" />}
                Transparent PNG
              </button>

              <button
                type="button"
                onClick={downloadSvg}
                className="py-3.5 px-4 rounded-2xl bg-white/10 border border-white/20 text-white text-xs font-semibold hover:bg-white/20 transition flex items-center justify-center gap-2"
              >
                {!isPro && <Lock className="w-3.5 h-3.5 text-amber-300" />}
                Vector SVG (Pro)
              </button>
            </div>
          </div>

          {/* Free vs Premium Comparison Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Simple Free Plan
              </div>
              <div className="font-display text-2xl font-bold mt-1">₹0 · Free</div>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-slate-400" /> 3 AI Logo Generations / Day</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-slate-400" /> 512px PNG Download</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-slate-400" /> Includes NEXVORA.Logo Watermark</li>
              </ul>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-[#2563EB]/25 to-[#090A0F] border border-[#60A5FA]/40 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold">
                    NEXVORA.Logo Pro
                  </span>
                  <Crown className="w-4 h-4 text-amber-300" />
                </div>
                <div className="font-display text-2xl font-bold mt-1">
                  ₹1,000 <span className="text-sm font-normal text-blue-200">/ $12 USD</span>
                </div>
                <ul className="mt-3 space-y-1.5 text-xs text-blue-100">
                  <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> Unlimited AI Generations</li>
                  <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> Zero Watermark · 2048px HD &amp; SVG</li>
                  <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-400" /> All 6 Luxury Styles + Commercial Rights</li>
                </ul>
              </div>
              {!isPro && (
                <button
                  type="button"
                  onClick={() => setShowUpgradeModal(true)}
                  className="mt-4 w-full py-2.5 rounded-full bg-white text-[#090A0F] text-xs font-bold hover:bg-amber-300 transition"
                >
                  Unlock Pro Now — ₹1,000 ($12)
                </button>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* UPGRADE TO PRO MODAL (₹1,000 / $12 USD + License Key Activation) */}
      <AnimatePresence>
        {showUpgradeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowUpgradeModal(false)}
            className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-[#11131C] border border-white/15 p-7 sm:p-8 space-y-6 shadow-2xl"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-amber-300">
                    <Crown className="w-3.5 h-3.5" /> NEXVORA.Logo Pro
                  </span>
                  <h2 className="font-serif text-3xl mt-1">
                    Remove Watermark &amp; Unlock Unlimited AI
                  </h2>
                  <p className="text-sm text-slate-400 mt-1">
                    One-time charge: <strong className="text-white">₹1,000 INR</strong>{" "}
                    (<strong className="text-blue-300">$12 USD</strong>) — lifetime commercial rights.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowUpgradeModal(false)}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Buy Request Form (sends directly to Admin Dashboard & kaustubh.dev05@gmail.com) */}
              {buySubmitted ? (
                <div className="rounded-2xl bg-emerald-500/15 border border-emerald-400/30 p-5 text-center space-y-2">
                  <ShieldCheck className="w-8 h-8 text-emerald-400 mx-auto" />
                  <div className="font-bold text-base">Pro Request Sent!</div>
                  <p className="text-xs text-slate-300">
                    We received your Pro request (₹1,000 / $12). Check your email for the payment link &amp; instant Pro License Key from <strong>kaustubh.dev05@gmail.com</strong>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handlePurchaseRequest} className="space-y-3">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    1. Request Pro License (₹1,000 / $12 USD)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={buyName}
                      onChange={(e) => setBuyName(e.target.value)}
                      placeholder="Your Name"
                      className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-xs text-white"
                    />
                    <input
                      type="email"
                      required
                      value={buyEmail}
                      onChange={(e) => setBuyEmail(e.target.value)}
                      placeholder="Your Email"
                      className="px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-xs text-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-[#2563EB] text-white text-xs font-bold hover:bg-white hover:text-[#090A0F] transition flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    Buy NEXVORA.Logo Pro — ₹1,000 ($12 USD)
                  </button>
                </form>
              )}

              {/* Already Paid? Enter License Key */}
              <form
                onSubmit={handleActivateLicense}
                className="pt-5 border-t border-white/10 space-y-3"
              >
                <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-slate-400">
                  <KeyRound className="w-3.5 h-3.5 text-amber-300" />
                  2. Already Purchased? Enter Pro License Key
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={licenseInput}
                    onChange={(e) => setLicenseInput(e.target.value)}
                    placeholder="Enter your NEXVORA Pro Key"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-xs text-white uppercase font-mono"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-amber-400 text-[#090A0F] text-xs font-bold hover:bg-white transition"
                  >
                    Unlock
                  </button>
                </div>
                {licenseMsg && (
                  <p className="text-xs text-amber-300 font-medium">{licenseMsg}</p>
                )}
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
