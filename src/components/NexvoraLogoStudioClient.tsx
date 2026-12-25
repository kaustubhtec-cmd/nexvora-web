"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Download,
  Crown,
  Lock,
  Check,
  Wand2,
  ArrowLeft,
  ShieldCheck,
  X,
  KeyRound,
  MousePointer2,
  PenTool,
  Type,
  Shapes,
  Layers,
  Palette,
  ZoomIn,
  Grid3X3,
  SlidersHorizontal,
  Undo2,
  Redo2,
  ChevronDown,
  FileImage,
  FileCode2,
  FileText,
  Trash2,
  CheckCircle2,
} from "lucide-react";

interface LogoTheme {
  id: string;
  name: string;
  bg: string;
  primary: string;
  secondary: string;
  text: string;
  glow: string;
}

const THEMES: LogoTheme[] = [
  {
    id: "gold",
    name: "Royal Gold",
    bg: "#0B0E17",
    primary: "#E5C16C",
    secondary: "#B8892E",
    text: "#FFFFFF",
    glow: "#E5C16C",
  },
  {
    id: "electric",
    name: "Electric Blue",
    bg: "#090D18",
    primary: "#60A5FA",
    secondary: "#2563EB",
    text: "#FFFFFF",
    glow: "#3B82F6",
  },
  {
    id: "platinum",
    name: "Platinum Silver",
    bg: "#0D1017",
    primary: "#F1F5F9",
    secondary: "#94A3B8",
    text: "#FFFFFF",
    glow: "#CBD5E1",
  },
  {
    id: "emerald",
    name: "Emerald Luxe",
    bg: "#071311",
    primary: "#34D399",
    secondary: "#059669",
    text: "#ECFDF5",
    glow: "#10B981",
  },
  {
    id: "crimson",
    name: "Crimson Crown",
    bg: "#14090C",
    primary: "#FB7185",
    secondary: "#E11D48",
    text: "#FFF1F2",
    glow: "#F43F5E",
  },
  {
    id: "ivory",
    name: "Ivory Obsidian",
    bg: "#F8FAFC",
    primary: "#0F172A",
    secondary: "#2563EB",
    text: "#0F172A",
    glow: "#2563EB",
  },
];

const QUICK_PROMPTS = [
  "minimalist geometric owl logo",
  "luxury golden crown perfume logo",
  "futuristic tech circuit N logo",
  "geometric mountain peak coffee logo",
  "minimalist diamond luxury fashion logo",
  "modern eagle esports gaming logo",
];

const FREE_DAILY_LIMIT = 3;
const VALID_PRO_KEYS = ["NEXVORA-PRO-2026", "NEXVORA1000", "KAUSTUBH-PRO"];

type IconKind =
  | "owl"
  | "crown"
  | "eagle"
  | "diamond"
  | "mountain"
  | "tech"
  | "lion"
  | "leaf"
  | "rocket"
  | "building"
  | "shield"
  | "monogram";

function detectIconKind(prompt: string): IconKind {
  const p = prompt.toLowerCase();
  if (/owl|night|bird|wisdom/.test(p)) return "owl";
  if (/crown|royal|king|queen|perfume|luxury|fashion|jewel/.test(p)) return "crown";
  if (/eagle|falcon|hawk|phoenix|wing|sport|gaming|esport/.test(p)) return "eagle";
  if (/diamond|gem|crystal|prism|boutique/.test(p)) return "diamond";
  if (/mountain|peak|coffee|cafe|outdoor|travel|nature/.test(p)) return "mountain";
  if (/lion|tiger|wolf|fox|beast|gym|fitness/.test(p)) return "lion";
  if (/leaf|eco|green|organic|spa|botanic|plant/.test(p)) return "leaf";
  if (/rocket|space|star|launch|startup|astro/.test(p)) return "rocket";
  if (/build|house|real estate|arch|infra|tower|city/.test(p)) return "building";
  if (/shield|secure|cyber|bank|finance|univ|college|school/.test(p)) return "shield";
  if (/tech|ai|circuit|code|web|dev|nexvora|cyber|digital/.test(p)) return "tech";
  return "owl";
}

function extractBrandFromPrompt(prompt: string, customBrand: string): string {
  if (customBrand.trim()) return customBrand.trim().toUpperCase().slice(0, 18);
  const p = prompt.toLowerCase();
  if (p.includes("owl")) return "NIGHT OWL";
  const stop = new Set([
    "a", "an", "the", "for", "with", "logo", "minimalist", "minimal",
    "geometric", "modern", "luxury", "futuristic", "design", "create",
    "make", "brand", "style", "golden", "gold", "vector", "icon",
  ]);
  const words = prompt
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !stop.has(w.toLowerCase()));
  if (words.length >= 2) return `${words[0]} ${words[1]}`.toUpperCase().slice(0, 18);
  if (words.length === 1) return words[0].toUpperCase().slice(0, 18);
  return "NEXVORA";
}

function buildGeometricEmblem(
  kind: IconKind,
  theme: LogoTheme,
  initials: string,
  variantIdx: number
): string {
  const c1 = theme.primary;
  const c2 = theme.secondary;
  const sw = variantIdx === 1 ? 3.2 : 2.8;
  const fillOpt = variantIdx === 2 ? `fill="${c1}" fill-opacity="0.14"` : `fill="none"`;

  if (kind === "owl") {
    return `
      <g transform="translate(256, 200)" stroke="${c1}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${fillOpt}>
        <!-- Outer Sweeping Geometric Wings (Video Night Owl Style) -->
        <path d="M-24 -8 C-62 -22 -104 -18 -134 2 C-110 14 -82 18 -56 12"/>
        <path d="M-28 6 C-64 4 -98 14 -120 32 C-94 36 -66 32 -44 22"/>
        <path d="M-32 22 C-58 26 -82 38 -98 54 C-74 52 -52 44 -34 34"/>
        <path d="M24 -8 C62 -22 104 -18 134 2 C110 14 82 18 56 12"/>
        <path d="M28 6 C64 4 98 14 120 32 C94 36 66 32 44 22"/>
        <path d="M32 22 C58 26 82 38 98 54 C74 52 52 44 34 34"/>
        <!-- Wing Inner Facet Lines -->
        <path d="M-46 -4 L-96 8 M-42 12 L-82 28 M46 -4 L96 8 M42 12 L82 28" stroke="${c2}" stroke-width="1.8"/>
        <!-- Owl Horned Brow & Head Crest -->
        <path d="M-44 -76 L-18 -58 L0 -68 L18 -58 L44 -76 L34 -36 L44 -14 L0 12 L-44 -14 L-34 -36 Z"/>
        <path d="M-34 -64 L-14 -48 L0 -54 L14 -48 L34 -64" stroke="${c2}" stroke-width="1.8"/>
        <!-- Piercing Geometric Eyes -->
        <polygon points="-28,-36 -10,-32 -16,-20 -30,-24" fill="${c1}" fill-opacity="0.22"/>
        <polygon points="28,-36 10,-32 16,-20 30,-24" fill="${c1}" fill-opacity="0.22"/>
        <circle cx="-19" cy="-28" r="3.2" fill="${c1}" stroke="none"/>
        <circle cx="19" cy="-28" r="3.2" fill="${c1}" stroke="none"/>
        <!-- Diamond Beak -->
        <polygon points="0,-24 8,-10 0,6 -8,-10" fill="${c1}" fill-opacity="0.28"/>
        <!-- Geometric Shield Chest & Tail -->
        <path d="M-32 8 L0 86 L32 8"/>
        <path d="M-20 22 L0 64 L20 22"/>
        <path d="M-12 36 L0 52 L12 36" stroke="${c2}" stroke-width="1.9"/>
        <line x1="0" y1="12" x2="0" y2="86" stroke="${c2}" stroke-width="1.6"/>
      </g>`;
  }

  if (kind === "crown") {
    return `
      <g transform="translate(256, 204)" stroke="${c1}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${fillOpt}>
        <polygon points="-92,38 -110,-42 -48,-6 0,-76 48,-6 110,-42 92,38"/>
        <polygon points="-70,26 -82,-22 -38,6 0,-52 38,6 82,-22 70,26" stroke="${c2}" stroke-width="1.8"/>
        <rect x="-92" y="48" width="184" height="16" rx="8"/>
        <circle cx="0" cy="-88" r="7" fill="${c1}" stroke="none"/>
        <circle cx="-112" cy="-54" r="5.5" fill="${c2}" stroke="none"/>
        <circle cx="112" cy="-54" r="5.5" fill="${c2}" stroke="none"/>
        <polygon points="0,-16 14,4 0,24 -14,4" fill="${c1}" fill-opacity="0.28"/>
      </g>`;
  }

  if (kind === "eagle") {
    return `
      <g transform="translate(256, 200)" stroke="${c1}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${fillOpt}>
        <path d="M0 -68 L22 -42 L12 -22 L128 -44 L96 4 L112 22 L46 32 L0 82 L-46 32 L-112 22 L-96 4 L-128 -44 L-12 -22 L-22 -42 Z"/>
        <path d="M-24 -12 L-92 -24 M-26 6 L-82 6 M24 -12 L92 -24 M26 6 L82 6" stroke="${c2}" stroke-width="1.9"/>
        <polygon points="0,-46 14,-24 0,14 -14,-24" fill="${c1}" fill-opacity="0.25"/>
      </g>`;
  }

  if (kind === "diamond") {
    return `
      <g transform="translate(256, 202)" stroke="${c1}" stroke-width="${sw}" stroke-linejoin="round" ${fillOpt}>
        <polygon points="-58,-62 58,-62 104,-14 0,84 -104,-14"/>
        <line x1="-104" y1="-14" x2="104" y2="-14"/>
        <polyline points="-58,-62 -34,-14 0,84 34,-14 58,-62"/>
        <polyline points="-34,-14 0,-62 34,-14" stroke="${c2}" stroke-width="1.9"/>
      </g>`;
  }

  if (kind === "mountain") {
    return `
      <g transform="translate(256, 206)" stroke="${c1}" stroke-width="${sw}" stroke-linejoin="round" ${fillOpt}>
        <circle cx="0" cy="-6" r="96" stroke-dasharray="${variantIdx === 1 ? "8 6" : "none"}"/>
        <polygon points="-78,44 -16,-54 24,14 48,-24 84,44"/>
        <polyline points="-34,-24 -16,-8 4,-22" stroke="${c2}" stroke-width="2"/>
        <circle cx="48" cy="-54" r="11" fill="${c1}" fill-opacity="0.25"/>
      </g>`;
  }

  if (kind === "lion") {
    return `
      <g transform="translate(256, 202)" stroke="${c1}" stroke-width="${sw}" stroke-linejoin="round" ${fillOpt}>
        <polygon points="0,-82 48,-64 82,-18 68,42 0,84 -68,42 -82,-18 -48,-64"/>
        <polygon points="0,-54 34,-38 48,4 0,54 -48,4 -34,-38" stroke="${c2}" stroke-width="2"/>
        <polygon points="-24,-14 -8,-8 -14,2 -26,-2" fill="${c1}" fill-opacity="0.3"/>
        <polygon points="24,-14 8,-8 14,2 26,-2" fill="${c1}" fill-opacity="0.3"/>
        <polygon points="0,4 12,18 0,32 -12,18" fill="${c1}" fill-opacity="0.25"/>
      </g>`;
  }

  if (kind === "leaf") {
    return `
      <g transform="translate(256, 202)" stroke="${c1}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${fillOpt}>
        <path d="M0 78 C-66 44 -74 -34 0 -82 C74 -34 66 44 0 78 Z"/>
        <line x1="0" y1="78" x2="0" y2="-56" stroke="${c2}" stroke-width="2.2"/>
        <path d="M0 24 L-32 -2 M0 24 L32 -2 M0 -10 L-24 -32 M0 -10 L24 -32" stroke="${c2}" stroke-width="1.9"/>
      </g>`;
  }

  if (kind === "rocket") {
    return `
      <g transform="translate(256, 202)" stroke="${c1}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${fillOpt}>
        <path d="M0 -84 C34 -48 40 2 28 44 L-28 44 C-40 2 -34 -48 0 -84 Z"/>
        <path d="M-28 16 L-62 46 L-28 44 M28 16 L62 46 L28 44"/>
        <circle cx="0" cy="-18" r="14" fill="${c1}" fill-opacity="0.22"/>
        <path d="M-12 52 L0 84 L12 52" stroke="${c2}" stroke-width="2.4"/>
      </g>`;
  }

  if (kind === "building") {
    return `
      <g transform="translate(256, 204)" stroke="${c1}" stroke-width="${sw}" stroke-linejoin="round" ${fillOpt}>
        <polygon points="-76,58 -76,-28 -26,-54 -26,58"/>
        <polygon points="-26,58 -26,-78 26,-54 26,58"/>
        <polygon points="26,58 26,-18 76,-40 76,58"/>
        <line x1="-98" y1="58" x2="98" y2="58" stroke="${c2}" stroke-width="3"/>
      </g>`;
  }

  if (kind === "shield") {
    return `
      <g transform="translate(256, 202)" stroke="${c1}" stroke-width="${sw}" stroke-linejoin="round" ${fillOpt}>
        <path d="M0 -80 L72 -48 V12 C72 54 36 74 0 88 C-36 74 -72 54 -72 12 V-48 Z"/>
        <path d="M0 -56 L48 -34 V8 C48 38 24 52 0 64 C-24 52 -48 38 -48 8 V-34 Z" stroke="${c2}" stroke-width="1.9"/>
        <text x="0" y="18" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="800" font-size="44" fill="${c1}" stroke="none">${initials}</text>
      </g>`;
  }

  // Tech / Circuit / Monogram
  return `
    <g transform="translate(256, 202)" stroke="${c1}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${fillOpt}>
      <polygon points="0,-82 72,-41 72,41 0,82 -72,41 -72,-41"/>
      <ellipse cx="0" cy="0" rx="94" ry="40" transform="rotate(-24)" stroke="${c2}" stroke-width="2.2"/>
      <text x="0" y="20" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="800" font-size="54" fill="${c1}" stroke="none">${initials}</text>
      <circle cx="-72" cy="-41" r="5" fill="${c2}" stroke="none"/>
      <circle cx="72" cy="41" r="5" fill="${c1}" stroke="none"/>
    </g>`;
}

/**
 * Generates the SVG Logo.
 * IMPORTANT: When `includeBackWatermark` is true (ONLY on Free Downloads),
 * the NEXVORA N Logo watermark is placed BEHIND (at the back of) the generated logo!
 */
function buildStudioLogoSvg(opts: {
  prompt: string;
  brand: string;
  theme: LogoTheme;
  variantIdx: number;
  transparentBg: boolean;
  includeBackWatermark: boolean;
}): string {
  const { prompt, brand, theme, variantIdx, transparentBg, includeBackWatermark } = opts;
  const kind = detectIconKind(prompt);
  const initials = brand
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("") || "N";

  const nexvoraN = (cx: number, cy: number, sc: number, op: number, rot: number) => `
    <g transform="translate(${cx}, ${cy}) rotate(${rot}) scale(${sc}) translate(-24, -24)" opacity="${op}">
      <path d="M4 12H10L13 15M44 36H38L35 33M38 6H42V10" stroke="${theme.text}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.65"/>
      <circle cx="4" cy="12" r="1.9" fill="${theme.primary}"/>
      <circle cx="44" cy="36" r="1.9" fill="${theme.text}"/>
      <ellipse cx="24" cy="24" rx="19" ry="10.5" transform="rotate(-24 24 24)" fill="none" stroke="${theme.text}" stroke-width="1.9"/>
      <path d="M14 33V15L29.5 33V15" fill="none" stroke="${theme.text}" stroke-width="3.8" stroke-linecap="square" stroke-linejoin="miter"/>
      <path d="M16.5 17.5L27 29.8" fill="none" stroke="${theme.primary}" stroke-width="1.9" stroke-linecap="round"/>
      <path d="M39 7L40.2 10.8L44 12L40.2 13.2L39 17L37.8 13.2L34 12L37.8 10.8L39 7Z" fill="${theme.primary}"/>
    </g>`;

  // Placed BEHIND the generated logo (only on Free Download)
  const backWatermarkLayer = includeBackWatermark
    ? `
      <g id="nexvora-back-watermark">
        ${nexvoraN(256, 252, 5.4, 0.16, -16)}
        ${nexvoraN(96, 100, 1.7, 0.12, -18)}
        ${nexvoraN(416, 408, 1.7, 0.12, -18)}
        <text x="256" y="486" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" letter-spacing="3.5" fill="${theme.text}" opacity="0.45">NEXVORA.LOGO · FREE EDITION</text>
      </g>`
    : "";

  const emblem = buildGeometricEmblem(kind, theme, initials, variantIdx);
  const letterSpacing = variantIdx === 3 ? 11 : 7.5;
  const fontFamily =
    variantIdx === 2
      ? "Georgia, serif"
      : "Space Grotesk, system-ui, sans-serif";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
    ${transparentBg ? "" : `<rect width="512" height="512" fill="${theme.bg}"/>`}
    ${backWatermarkLayer}
    ${emblem}
    <text x="256" y="382" text-anchor="middle" font-family="${fontFamily}" font-weight="700" font-size="40" letter-spacing="${letterSpacing}" fill="${theme.text}">${brand}</text>
  </svg>`;
}

export function NexvoraLogoStudioClient() {
  const [prompt, setPrompt] = useState("minimalist geometric owl logo");
  const [customBrand, setCustomBrand] = useState("");
  const [themeIdx, setThemeIdx] = useState(0);
  const [variantIdx, setVariantIdx] = useState(0);
  const [showGrid, setShowGrid] = useState(true);
  const [activeTool, setActiveTool] = useState("wand");
  const [showRightPanel, setShowRightPanel] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);

  // Cinematic 0% -> 100% generation state
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hasGenerated, setHasGenerated] = useState(true);
  const [successToast, setSuccessToast] = useState(false);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  // Free limit & Pro state
  const [isPro, setIsPro] = useState(false);
  const [freeUsed, setFreeUsed] = useState(0);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [licenseInput, setLicenseInput] = useState("");
  const [licenseMsg, setLicenseMsg] = useState<string | null>(null);
  const [buyEmail, setBuyEmail] = useState("");
  const [buyName, setBuyName] = useState("");
  const [buySubmitted, setBuySubmitted] = useState(false);

  const vortexCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const theme = THEMES[themeIdx];
  const resolvedBrand = extractBrandFromPrompt(prompt, customBrand);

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

  // Animated swirling particle vortex on canvas during generation (exact video 00:04 effect)
  useEffect(() => {
    if (!isGenerating || !vortexCanvasRef.current) return;
    const canvas = vortexCanvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    const w = (canvas.width = 640);
    const h = (canvas.height = 480);
    const cx = w / 2;
    const cy = h / 2;

    const particles = Array.from({ length: 130 }, (_, i) => ({
      angle: (i / 130) * Math.PI * 2 * 3,
      radius: 40 + Math.random() * 240,
      speed: 0.04 + Math.random() * 0.05,
      size: 1.2 + Math.random() * 2.4,
      color: i % 3 === 0 ? "#60A5FA" : i % 3 === 1 ? "#E5C16C" : "#FFFFFF",
    }));

    const draw = () => {
      ctx.fillStyle = "rgba(11, 14, 23, 0.24)";
      ctx.fillRect(0, 0, w, h);

      for (const p of particles) {
        p.angle += p.speed;
        p.radius = p.radius > 28 ? p.radius - 1.4 : 250;
        const x = cx + Math.cos(p.angle) * p.radius;
        const y = cy + Math.sin(p.angle) * p.radius;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Subtle glowing streak
        const px = cx + Math.cos(p.angle - 0.14) * (p.radius + 8);
        const py = cy + Math.sin(p.angle - 0.14) * (p.radius + 8);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(px, py);
        ctx.strokeStyle = p.color;
        ctx.globalAlpha = 0.4;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
  }, [isGenerating]);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    if (!isPro && freeUsed >= FREE_DAILY_LIMIT) {
      setShowUpgradeModal(true);
      return;
    }

    setShowExportMenu(false);
    setSuccessToast(false);
    setIsGenerating(true);
    setProgress(0);

    let pct = 0;
    const timer = setInterval(() => {
      pct += Math.floor(10 + Math.random() * 14);
      if (pct >= 100) {
        pct = 100;
        setProgress(100);
        clearInterval(timer);
        setTimeout(() => {
          setIsGenerating(false);
          setHasGenerated(true);
          setSuccessToast(true);
          if (!isPro) {
            const updated = freeUsed + 1;
            setFreeUsed(updated);
            localStorage.setItem("nexvora_logo_used", String(updated));
          }
          setTimeout(() => setSuccessToast(false), 3800);
        }, 280);
      } else {
        setProgress(pct);
      }
    }, 110);
  };

  // Preview SVG: ALWAYS clean (NO watermark during preview!)
  const previewSvg = buildStudioLogoSvg({
    prompt,
    brand: resolvedBrand,
    theme,
    variantIdx,
    transparentBg: false,
    includeBackWatermark: false,
  });

  // Download Raster (PNG / Transparent PNG / JPG)
  // Free Plan -> NEXVORA N Logo watermark is rendered BEHIND the generated logo ONLY on download!
  // Pro Plan -> 100% Zero Watermark, 2048px Ultra-HD!
  const exportRaster = (format: "png" | "png-transparent" | "jpg") => {
    setShowExportMenu(false);
    const transparent = format === "png-transparent";
    const svg = buildStudioLogoSvg({
      prompt,
      brand: resolvedBrand,
      theme,
      variantIdx,
      transparentBg: transparent,
      includeBackWatermark: !isPro, // <-- Watermark at BACK of logo ONLY on Free download!
    });

    const size = isPro ? 2048 : 768;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      if (format === "jpg") {
        ctx.fillStyle = theme.bg;
        ctx.fillRect(0, 0, size, size);
      }
      ctx.drawImage(img, 0, 0, size, size);
      URL.revokeObjectURL(url);
      const ext = format === "jpg" ? "jpg" : "png";
      const mime = format === "jpg" ? "image/jpeg" : "image/png";
      const fileSlug = resolvedBrand.toLowerCase().replace(/\s+/g, "_");
      const filename = `${fileSlug}_logo.${ext}`;
      const a = document.createElement("a");
      a.download = filename;
      a.href = canvas.toDataURL(mime, 0.95);
      a.click();

      setDownloadToast(
        `${filename} — Download Complete (${isPro ? "2K Pro · No Watermark" : "Free · NEXVORA N Watermark at Back"})`
      );
      setTimeout(() => setDownloadToast(null), 4500);
    };
    img.src = url;
  };

  const exportVectorSvg = () => {
    setShowExportMenu(false);
    if (!isPro) {
      setShowUpgradeModal(true);
      return;
    }
    const svg = buildStudioLogoSvg({
      prompt,
      brand: resolvedBrand,
      theme,
      variantIdx,
      transparentBg: true,
      includeBackWatermark: false,
    });
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const fileSlug = resolvedBrand.toLowerCase().replace(/\s+/g, "_");
    const a = document.createElement("a");
    a.download = `${fileSlug}_vector.svg`;
    a.href = url;
    a.click();
    URL.revokeObjectURL(url);
    setDownloadToast(`${fileSlug}_vector.svg — Vector SVG Exported`);
    setTimeout(() => setDownloadToast(null), 4000);
  };

  const handleActivateLicense = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = licenseInput.trim().toUpperCase();
    if (VALID_PRO_KEYS.includes(clean)) {
      localStorage.setItem("nexvora_logo_pro", "true");
      setIsPro(true);
      setLicenseMsg("NEXVORA.Logo Pro Activated! Zero watermark & unlimited HD exports unlocked.");
      setTimeout(() => {
        setShowUpgradeModal(false);
        setLicenseMsg(null);
      }, 1400);
    } else {
      setLicenseMsg("Invalid key. Submit the form above to receive your Pro key (₹1,000 / $12).");
    }
  };

  const handlePurchaseRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyEmail.trim() || !buyName.trim()) return;
    try {
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: buyName.trim(),
          email: buyEmail.trim(),
          business_name: resolvedBrand,
          website_type: "NEXVORA.Logo Pro License (₹1,000 / $12 USD)",
          budget_range: "₹1,000 INR / $12 USD",
          requirements: `Upgrade request for NEXVORA.Logo Pro (Zero Watermark + Unlimited AI Generations + 2K PNG & Vector SVG). Prompt: "${prompt}".`,
        }),
      });
    } catch {
      // Ignore network hiccup
    }
    setBuySubmitted(true);
  };

  const remainingFree = Math.max(0, FREE_DAILY_LIMIT - freeUsed);

  return (
    <div className="min-h-screen h-screen flex flex-col bg-[#0B0E17] text-white overflow-hidden select-none">
      {/* TOP STUDIO HEADER BAR (Matches Video Top Bar) */}
      <header className="h-13 shrink-0 border-b border-white/10 bg-[#0E121D] px-3 sm:px-5 flex items-center justify-between gap-3 z-40">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/"
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 transition"
            title="Back to NEXVORA Web"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#6366F1] to-[#2563EB] flex items-center justify-center font-display font-bold text-xs shadow-md shrink-0">
            AI
          </div>
          <span className="font-display font-semibold text-sm tracking-tight truncate">
            NEXVORA<span className="text-[#60A5FA]">.Logo</span>{" "}
            <span className="hidden sm:inline text-slate-400 font-normal">
              AI Studio
            </span>
          </span>
        </div>

        {/* Center Status / Free Credits Pill */}
        <div className="hidden md:flex items-center gap-2 text-[11px] font-mono">
          {isPro ? (
            <span className="px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/40 text-amber-300 flex items-center gap-1.5">
              <Crown className="w-3.5 h-3.5" /> PRO · ZERO WATERMARK
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setShowUpgradeModal(true)}
              className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 flex items-center gap-2 transition"
            >
              <span>Free Plan: {remainingFree}/{FREE_DAILY_LIMIT} left</span>
              <span className="text-amber-300 font-semibold">· Go Pro ₹1,000 ($12)</span>
            </button>
          )}
        </div>

        {/* Right Controls + Export Dropdown */}
        <div className="flex items-center gap-2 relative">
          <button
            type="button"
            onClick={() => setVariantIdx((v) => (v + 3) % 4)}
            className="hidden sm:flex p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition"
            title="Previous Variant"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setVariantIdx((v) => (v + 1) % 4)}
            className="hidden sm:flex p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition"
            title="Next Variant"
          >
            <Redo2 className="w-4 h-4" />
          </button>

          {!isPro && (
            <button
              type="button"
              onClick={() => setShowUpgradeModal(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400/15 border border-amber-300/35 text-amber-300 text-xs font-semibold hover:bg-amber-400/25 transition"
            >
              <Crown className="w-3.5 h-3.5" />
              Pro ₹1,000
            </button>
          )}

          {/* Glowing Export Button (Matches Video 00:07) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowExportMenu((s) => !s)}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-[#6366F1] to-[#4F46E5] hover:from-[#818CF8] hover:to-[#6366F1] text-white text-xs font-semibold shadow-[0_0_24px_rgba(99,102,241,0.45)] transition"
            >
              <Download className="w-3.5 h-3.5" />
              Export
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            <AnimatePresence>
              {showExportMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  className="absolute right-0 mt-2 w-64 rounded-xl bg-[#131826] border border-white/15 shadow-2xl p-1.5 z-50"
                >
                  <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-slate-400 border-b border-white/10 mb-1">
                    {isPro
                      ? "Pro Export · Zero Watermark"
                      : "Free Export · N Watermark Behind Logo"}
                  </div>

                  <button
                    type="button"
                    onClick={() => exportRaster("png-transparent")}
                    className="w-full px-3 py-2.5 rounded-lg hover:bg-white/10 flex items-center justify-between text-xs text-slate-200 transition"
                  >
                    <span className="flex items-center gap-2.5">
                      <FileImage className="w-4 h-4 text-[#60A5FA]" />
                      .PNG (Transparent)
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {isPro ? "2K" : "Free"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => exportRaster("jpg")}
                    className="w-full px-3 py-2.5 rounded-lg hover:bg-white/10 flex items-center justify-between text-xs text-slate-200 transition"
                  >
                    <span className="flex items-center gap-2.5">
                      <FileImage className="w-4 h-4 text-amber-300" />
                      .JPG (High Quality)
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {isPro ? "2K" : "Free"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => exportRaster("png")}
                    className="w-full px-3 py-2.5 rounded-lg hover:bg-white/10 flex items-center justify-between text-xs text-slate-200 transition"
                  >
                    <span className="flex items-center gap-2.5">
                      <FileImage className="w-4 h-4 text-emerald-400" />
                      .PNG (Card Background)
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {isPro ? "2K" : "Free"}
                    </span>
                  </button>

                  <div className="my-1 border-t border-white/10" />

                  <button
                    type="button"
                    onClick={exportVectorSvg}
                    className="w-full px-3 py-2.5 rounded-lg hover:bg-white/10 flex items-center justify-between text-xs text-slate-200 transition"
                  >
                    <span className="flex items-center gap-2.5">
                      <FileCode2 className="w-4 h-4 text-purple-400" />
                      .SVG (Vector)
                    </span>
                    {!isPro ? (
                      <span className="inline-flex items-center gap-1 text-[10px] text-amber-300 font-semibold">
                        <Lock className="w-3 h-3" /> Pro
                      </span>
                    ) : (
                      <span className="text-[10px] text-emerald-400">Unlocked</span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowExportMenu(false);
                      if (!isPro) setShowUpgradeModal(true);
                      else exportVectorSvg();
                    }}
                    className="w-full px-3 py-2.5 rounded-lg hover:bg-white/10 flex items-center justify-between text-xs text-slate-200 transition"
                  >
                    <span className="flex items-center gap-2.5">
                      <FileText className="w-4 h-4 text-rose-400" />
                      .PDF (Print Ready)
                    </span>
                    {!isPro ? (
                      <span className="inline-flex items-center gap-1 text-[10px] text-amber-300 font-semibold">
                        <Lock className="w-3 h-3" /> Pro
                      </span>
                    ) : (
                      <span className="text-[10px] text-emerald-400">Unlocked</span>
                    )}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* SUB-TOOLBAR WITH BRAND & STYLE QUICK CONTROLS */}
      <div className="h-9 shrink-0 border-b border-white/10 bg-[#0C101A] px-3 sm:px-5 flex items-center justify-between gap-3 text-[11px] text-slate-400">
        <div className="flex items-center gap-3 overflow-x-auto">
          <span className="font-mono text-white/80 shrink-0">Logo AI</span>
          <span className="text-white/20">|</span>
          <input
            type="text"
            value={customBrand}
            onChange={(e) => setCustomBrand(e.target.value)}
            placeholder={`Brand text: ${resolvedBrand}`}
            className="bg-white/5 border border-white/10 rounded px-2 py-0.5 text-[11px] text-white placeholder:text-slate-500 w-36 focus:outline-none focus:border-[#60A5FA]"
          />
          <div className="flex items-center gap-1.5">
            {THEMES.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setThemeIdx(idx)}
                title={t.name}
                className={`w-4 h-4 rounded-full border transition ${
                  themeIdx === idx
                    ? "border-white scale-115 ring-2 ring-[#60A5FA]/50"
                    : "border-white/25 opacity-75 hover:opacity-100"
                }`}
                style={{ background: `linear-gradient(135deg, ${t.primary}, ${t.secondary})` }}
              />
            ))}
          </div>
        </div>

        {/* Variant Switcher */}
        <div className="hidden sm:flex items-center gap-1.5">
          {[0, 1, 2, 3].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setVariantIdx(v)}
              className={`px-2 py-0.5 rounded text-[10px] font-mono transition ${
                variantIdx === v
                  ? "bg-[#6366F1] text-white"
                  : "bg-white/5 text-slate-400 hover:text-white"
              }`}
            >
              V{v + 1}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN WORKSPACE: LEFT RAIL + GRID CANVAS + RIGHT RAIL */}
      <div className="flex-1 flex min-h-0 relative">
        {/* LEFT VERTICAL TOOL RAIL (Matches Video Left Toolbar) */}
        <aside className="w-12 shrink-0 border-r border-white/10 bg-[#0E121D] py-3 flex flex-col items-center justify-between z-20">
          <div className="flex flex-col items-center gap-2">
            {[
              { id: "select", icon: MousePointer2, label: "Select" },
              { id: "wand", icon: Wand2, label: "AI Generator" },
              { id: "pen", icon: PenTool, label: "Vector Paths" },
              { id: "type", icon: Type, label: "Typography" },
              { id: "shapes", icon: Shapes, label: "Geometry" },
              { id: "palette", icon: Palette, label: "Colors" },
              { id: "grid", icon: Grid3X3, label: "Toggle Grid" },
              { id: "zoom", icon: ZoomIn, label: "Cycle Variant" },
            ].map((tool) => {
              const Icon = tool.icon;
              const active = activeTool === tool.id;
              return (
                <button
                  key={tool.id}
                  type="button"
                  title={tool.label}
                  onClick={() => {
                    setActiveTool(tool.id);
                    if (tool.id === "grid") setShowGrid((g) => !g);
                    if (tool.id === "palette") setThemeIdx((i) => (i + 1) % THEMES.length);
                    if (tool.id === "zoom") setVariantIdx((v) => (v + 1) % 4);
                    if (tool.id === "shapes") setShowRightPanel((p) => !p);
                  }}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition ${
                    active
                      ? "bg-[#6366F1]/25 text-[#818CF8] border border-[#6366F1]/50"
                      : "text-slate-400 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowUpgradeModal(true)}
            title="Upgrade to Pro (₹1,000 / $12)"
            className="w-8 h-8 rounded-lg bg-amber-400/15 text-amber-300 flex items-center justify-center hover:bg-amber-400/25 transition"
          >
            <Crown className="w-4 h-4" />
          </button>
        </aside>

        {/* CENTER DARK BLUEPRINT CANVAS WITH RULERS + VORTEX + FLOATING PROMPT BAR */}
        <main
          className="flex-1 relative flex flex-col items-center justify-between overflow-hidden"
          style={{
            backgroundColor: "#0B0E17",
            backgroundImage: showGrid
              ? "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)"
              : "none",
            backgroundSize: "24px 24px",
          }}
        >
          {/* Top Horizontal Pixel Ruler */}
          <div className="w-full h-5 border-b border-white/10 bg-[#0D111C]/90 px-4 flex items-center justify-between text-[9px] font-mono text-slate-500 shrink-0">
            {["0", "50", "100", "150", "200", "250", "300", "350", "400", "450", "500"].map(
              (n) => (
                <span key={n}>{n}</span>
              )
            )}
          </div>

          {/* Green "Logo Generated Successfully" Toast (Matches Video 00:06) */}
          <AnimatePresence>
            {successToast && (
              <motion.div
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                className="absolute top-8 left-1/2 -translate-x-1/2 z-30 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-400/45 text-emerald-300 text-xs font-semibold backdrop-blur-md shadow-xl"
              >
                <CheckCircle2 className="w-4 h-4" />
                Logo Generated Successfully
              </motion.div>
            )}
          </AnimatePresence>

          {/* CENTER STAGE: Particle Vortex OR Crisp Generated Logo */}
          <div className="flex-1 w-full flex items-center justify-center p-4 sm:p-6 relative min-h-0">
            {isGenerating ? (
              <div className="relative w-full max-w-[460px] aspect-square flex items-center justify-center">
                <canvas
                  ref={vortexCanvasRef}
                  className="w-full h-full rounded-3xl opacity-95"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="w-28 h-28 rounded-full bg-[#0B0E17]/85 border-2 border-[#60A5FA] shadow-[0_0_50px_rgba(96,165,250,0.65)] flex flex-col items-center justify-center backdrop-blur-md">
                    <span className="font-display text-2xl font-bold text-white">
                      {progress}%
                    </span>
                    <span className="text-[9px] font-mono uppercase tracking-widest text-[#60A5FA]">
                      AI Vector
                    </span>
                  </div>
                </div>
              </div>
            ) : hasGenerated ? (
              <motion.div
                key={`${prompt}-${themeIdx}-${variantIdx}-${resolvedBrand}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full max-w-[360px] sm:max-w-[400px] aspect-square rounded-2xl overflow-hidden border border-white/15 shadow-[0_30px_90px_-15px_rgba(0,0,0,0.8)]"
                style={{ backgroundColor: theme.bg }}
              >
                {/* Crisp Full-Fit SVG Logo (Zero Watermark in Preview!) */}
                <div
                  className="w-full h-full"
                  dangerouslySetInnerHTML={{ __html: previewSvg }}
                />

                {/* Subtle Hover Download Hint */}
                {!isPro && (
                  <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/65 border border-white/10 text-[9px] font-mono text-slate-300 backdrop-blur-sm">
                    Free Download adds NEXVORA N behind logo
                  </div>
                )}
              </motion.div>
            ) : null}
          </div>

          {/* BOTTOM FLOATING PROMPT BAR (Matches Video 00:00–00:03) */}
          <div className="w-full max-w-2xl px-4 pb-5 shrink-0 z-20">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleGenerate();
              }}
              className="rounded-2xl bg-[#131826]/95 border border-white/15 p-2.5 shadow-[0_20px_60px_rgba(0,0,0,0.7)] backdrop-blur-md"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Enter prompt for logo generation... (e.g. minimalist geometric owl logo)"
                  className="flex-1 bg-transparent px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#6366F1] hover:from-[#3B82F6] hover:to-[#818CF8] text-white text-xs sm:text-sm font-semibold shadow-lg transition shrink-0 flex items-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4" />
                  {isGenerating ? `${progress}%` : "Generate"}
                </button>
              </div>

              {/* Prompt Suggestions Strip */}
              <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between gap-2 overflow-x-auto">
                <div className="flex items-center gap-1.5">
                  {QUICK_PROMPTS.slice(0, 4).map((qp) => (
                    <button
                      key={qp}
                      type="button"
                      onClick={() => setPrompt(qp)}
                      className="shrink-0 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/12 text-[10px] text-slate-300 transition"
                    >
                      {qp}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setPrompt("")}
                  title="Clear Prompt"
                  className="p-1 text-slate-500 hover:text-white shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>

          {/* Bottom-Right Download Complete Toast (Matches Video 00:09) */}
          <AnimatePresence>
            {downloadToast && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                className="absolute bottom-5 right-5 z-40 max-w-xs rounded-xl bg-[#131826] border border-emerald-400/40 px-4 py-3 shadow-2xl flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-200 leading-snug">
                  <div className="font-semibold text-white">Download Complete</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{downloadToast}</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* RIGHT UTILITY RAIL (Matches Video Right Icons) */}
        <aside className="hidden sm:flex w-12 shrink-0 border-l border-white/10 bg-[#0E121D] py-3 flex-col items-center justify-between z-20">
          <div className="flex flex-col items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowRightPanel((p) => !p)}
              title="Prompt Templates & Plans"
              className="w-8 h-8 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 flex items-center justify-center transition"
            >
              <Layers className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setThemeIdx((i) => (i + 1) % THEMES.length)}
              title="Switch Palette"
              className="w-8 h-8 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 flex items-center justify-center transition"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowRightPanel((p) => !p)}
            title="AI Studio Info"
            className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6366F1] to-[#2563EB] text-white flex items-center justify-center shadow-lg"
          >
            <Sparkles className="w-4 h-4" />
          </button>
        </aside>

        {/* OPTIONAL SLIDE-OUT RIGHT DRAWER (Templates + Free vs Pro Plan) */}
        <AnimatePresence>
          {showRightPanel && (
            <motion.div
              initial={{ x: 280, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 280, opacity: 0 }}
              className="absolute right-12 top-0 bottom-0 w-72 bg-[#101522] border-l border-white/10 p-4 overflow-y-auto z-30 space-y-5 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-300">
                  AI Presets &amp; Plans
                </span>
                <button
                  type="button"
                  onClick={() => setShowRightPanel(false)}
                  className="p-1 rounded hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2">
                <div className="text-[10px] font-mono uppercase text-slate-400">
                  Try Prompt Presets
                </div>
                {QUICK_PROMPTS.map((qp) => (
                  <button
                    key={qp}
                    type="button"
                    onClick={() => {
                      setPrompt(qp);
                      setShowRightPanel(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-slate-200 transition"
                  >
                    {qp}
                  </button>
                ))}
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-[#2563EB]/25 to-[#0B0E17] border border-[#60A5FA]/40 p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase text-amber-300 font-bold">
                    NEXVORA.Logo Pro
                  </span>
                  <Crown className="w-4 h-4 text-amber-300" />
                </div>
                <div className="font-display text-2xl font-bold">
                  ₹1,000 <span className="text-xs font-normal text-blue-200">/ $12 USD</span>
                </div>
                <ul className="space-y-1 text-[11px] text-slate-300">
                  <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-400" /> Unlimited AI Generations</li>
                  <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-400" /> Zero Watermark on Download</li>
                  <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-400" /> 2048px PNG, JPG &amp; Vector SVG</li>
                </ul>
                {!isPro && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowRightPanel(false);
                      setShowUpgradeModal(true);
                    }}
                    className="w-full mt-2 py-2 rounded-full bg-white text-[#0B0E17] text-xs font-bold hover:bg-amber-300 transition"
                  >
                    Upgrade Now
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* UPGRADE TO PRO MODAL (₹1,000 / $12 USD + License Key Unlock) */}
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
              className="w-full max-w-lg rounded-3xl bg-[#111522] border border-white/15 p-7 sm:p-8 space-y-6 shadow-2xl"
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
                      className="px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder:text-slate-500"
                    />
                    <input
                      type="email"
                      required
                      value={buyEmail}
                      onChange={(e) => setBuyEmail(e.target.value)}
                      placeholder="Your Email"
                      className="px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder:text-slate-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-white text-[#0B0E17] font-bold text-sm hover:bg-amber-300 transition"
                  >
                    Buy NEXVORA.Logo Pro — ₹1,000 ($12 USD)
                  </button>
                </form>
              )}

              <form onSubmit={handleActivateLicense} className="pt-4 border-t border-white/10 space-y-2.5">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-[#60A5FA]" />
                  2. Already Paid? Enter Your Pro License Key
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={licenseInput}
                    onChange={(e) => setLicenseInput(e.target.value)}
                    placeholder="Enter Pro Key"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white uppercase font-mono"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-[#2563EB] text-white text-xs font-bold hover:bg-[#1D4ED8] transition"
                  >
                    Activate
                  </button>
                </div>
                {licenseMsg && (
                  <p className="text-xs text-emerald-300 pt-1">{licenseMsg}</p>
                )}
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
