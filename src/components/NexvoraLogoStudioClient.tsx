"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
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
  Type,
  Shapes,
  Grid3X3,
  Undo2,
  Redo2,
  ChevronDown,
  FileImage,
  FileCode2,
  FileText,
  Trash2,
  CheckCircle2,
  LayoutGrid,
  Upload,
  FolderKanban,
  Search,
  Save,
  Plus,
} from "lucide-react";
import {
  STUDIO_THEMES,
  LIBRARY_CATEGORIES,
  getLogoTemplateLibrary,
  detectIconKind,
  buildStudioLogoSvg,
  type IconKind,
  type LibraryCategory,
  type LogoTemplateItem,
} from "@/lib/logoLibrary";

const QUICK_PROMPTS = [
  "minimalist geometric owl logo",
  "Create a luxury golden lion logo for a clothing brand named ROYAL",
  "Create a modern futuristic N logo for NEXORA with metallic silver on dark navy",
  "luxury golden crown perfume logo",
  "geometric mountain peak coffee logo",
  "modern eagle esports gaming logo",
];

const AI_LOGO_STYLES = [
  "Minimalist",
  "Luxury",
  "Modern",
  "3D",
  "Gaming",
  "Technology",
  "Corporate",
  "Abstract",
  "Mascot",
  "Vintage",
  "Lettermark",
  "Emblem",
  "Gradient",
  "Metallic",
  "Futuristic",
  "Elegant",
] as const;

interface AiConcept {
  id: string;
  label: string;
  aiImageUrl: string;
  variantIdx: number;
  failed?: boolean;
}

const CANVAS_FORMATS = [
  { id: "logo", label: "Logo (1:1)", aspect: "aspect-square max-w-[390px]" },
  { id: "insta", label: "Instagram Post (1:1)", aspect: "aspect-square max-w-[390px]" },
  { id: "poster", label: "Poster / Flyer (4:5)", aspect: "aspect-[4/5] max-w-[330px]" },
  { id: "thumb", label: "YouTube Thumbnail (16:9)", aspect: "aspect-video max-w-[520px]" },
  { id: "card", label: "Business Card (16:9)", aspect: "aspect-video max-w-[520px]" },
];

const FREE_DAILY_LIMIT = 3;
const VALID_PRO_KEYS = ["NEXVORA-PRO-2026", "NEXVORA1000", "KAUSTUBH-PRO"];

type SidebarTab = "ai" | "library" | "text" | "elements" | "uploads" | "projects";

interface SavedProject {
  id: string;
  name: string;
  tagline: string;
  icon: IconKind;
  themeIdx: number;
  variantIdx: number;
  frameStyle: LogoTemplateItem["frameStyle"];
  fontStyle: LogoTemplateItem["fontStyle"];
  savedAt: string;
}

interface OverlayElement {
  id: string;
  kind: "star" | "ring" | "badge" | "line";
  x: number;
  y: number;
  scale: number;
}

function extractBrandFromPrompt(prompt: string, customBrand: string): string {
  if (customBrand.trim()) return customBrand.trim().toUpperCase().slice(0, 20);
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
  if (words.length >= 2) return `${words[0]} ${words[1]}`.toUpperCase().slice(0, 20);
  if (words.length === 1) return words[0].toUpperCase().slice(0, 20);
  return "NEXVORA";
}

export function NexvoraLogoStudioClient() {
  // Canva-style Left Panel Tab
  const [sidebarTab, setSidebarTab] = useState<SidebarTab>("library");

  // Core Design State
  const [prompt, setPrompt] = useState("minimalist geometric owl logo");
  const [customBrand, setCustomBrand] = useState("NIGHT OWL");
  const [tagline, setTagline] = useState("");
  const [iconKind, setIconKind] = useState<IconKind>("owl");
  const [themeIdx, setThemeIdx] = useState(0);
  const [variantIdx, setVariantIdx] = useState(0);
  const [frameStyle, setFrameStyle] = useState<LogoTemplateItem["frameStyle"]>("none");
  const [fontStyle, setFontStyle] = useState<LogoTemplateItem["fontStyle"]>("sans");
  const [canvasFormat, setCanvasFormat] = useState(CANVAS_FORMATS[0]);
  const [showGrid, setShowGrid] = useState(true);
  const [showExportMenu, setShowExportMenu] = useState(false);

  // Interactive Elements & Uploads
  const [overlays, setOverlays] = useState<OverlayElement[]>([]);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [savedProjects, setSavedProjects] = useState<SavedProject[]>([]);

  // 1,000+ Pro Library Search & Pagination
  const allTemplates = useMemo(() => getLogoTemplateLibrary(), []);
  const [libSearch, setLibSearch] = useState("");
  const [libCategory, setLibCategory] = useState<LibraryCategory>("All");
  const [libLimit, setLibLimit] = useState(24);

  const filteredTemplates = useMemo(() => {
    const q = libSearch.trim().toLowerCase();
    return allTemplates.filter((t) => {
      if (libCategory !== "All" && t.category !== libCategory) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.icon.toLowerCase().includes(q) ||
        t.tagline.toLowerCase().includes(q)
      );
    });
  }, [allTemplates, libSearch, libCategory]);

  // Cinematic 0% -> 100% generation state + 4 AI Concepts
  const [aiStyle, setAiStyle] = useState<string>("Luxury");
  const [aiConcepts, setAiConcepts] = useState<AiConcept[]>([]);
  const [activeConceptIdx, setActiveConceptIdx] = useState<number>(0);
  const [useAiImageView, setUseAiImageView] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [successToast, setSuccessToast] = useState<string | null>(null);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  // Free limit & 2-Month Pro Subscription State
  const [isPro, setIsPro] = useState(false);
  const [proExpiry, setProExpiry] = useState<string | null>(null);
  const [freeUsed, setFreeUsed] = useState(0);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [licenseInput, setLicenseInput] = useState("");
  const [licenseMsg, setLicenseMsg] = useState<string | null>(null);
  const [buyEmail, setBuyEmail] = useState("");
  const [buyName, setBuyName] = useState("");
  const [buySubmitted, setBuySubmitted] = useState(false);

  const vortexCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const theme = STUDIO_THEMES[themeIdx];
  const resolvedBrand = extractBrandFromPrompt(prompt, customBrand);

  useEffect(() => {
    const proSaved = localStorage.getItem("nexvora_logo_pro") === "true";
    const exp = localStorage.getItem("nexvora_logo_pro_exp");
    if (proSaved) {
      if (!exp || new Date(exp).getTime() > Date.now()) {
        setIsPro(true);
        setProExpiry(exp);
      } else {
        localStorage.removeItem("nexvora_logo_pro");
      }
    }
    const today = new Date().toISOString().slice(0, 10);
    if (localStorage.getItem("nexvora_logo_day") === today) {
      setFreeUsed(Number(localStorage.getItem("nexvora_logo_used") || "0"));
    } else {
      localStorage.setItem("nexvora_logo_day", today);
      localStorage.setItem("nexvora_logo_used", "0");
    }
    try {
      const saved = JSON.parse(localStorage.getItem("nexvora_studio_projects") || "[]");
      if (Array.isArray(saved)) setSavedProjects(saved);
    } catch {}
  }, []);

  // Particle vortex animation during AI generation
  useEffect(() => {
    if (!isGenerating || !vortexCanvasRef.current) return;
    const canvas = vortexCanvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    const w = (canvas.width = 520);
    const h = (canvas.height = 520);
    const cx = w / 2;
    const cy = h / 2;

    const particles = Array.from({ length: 130 }, (_, i) => ({
      angle: (i / 130) * Math.PI * 2 * 3,
      radius: 40 + Math.random() * 210,
      speed: 0.045 + Math.random() * 0.05,
      size: 1.2 + Math.random() * 2.4,
      color: i % 3 === 0 ? "#60A5FA" : i % 3 === 1 ? "#E5C16C" : "#A78BFA",
    }));

    const draw = () => {
      ctx.fillStyle = "rgba(11, 14, 23, 0.24)";
      ctx.fillRect(0, 0, w, h);
      for (const p of particles) {
        p.angle += p.speed;
        p.radius = p.radius > 28 ? p.radius - 1.5 : 220;
        const x = cx + Math.cos(p.angle) * p.radius;
        const y = cy + Math.sin(p.angle) * p.radius;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, [isGenerating]);

  const showNotice = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(null), 3200);
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    if (!isPro && freeUsed >= FREE_DAILY_LIMIT) {
      setShowUpgradeModal(true);
      return;
    }

    setShowExportMenu(false);
    setIsGenerating(true);
    setProgress(0);
    const detected = detectIconKind(prompt);
    const inferredBrand = extractBrandFromPrompt(prompt, "");

    // Trigger real server-side AI 4-concept generation API in parallel with vortex animation
    let fetchedConcepts: AiConcept[] = [];
    fetch("/api/logo/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, style: aiStyle, brand: inferredBrand }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.concepts) fetchedConcepts = data.concepts;
      })
      .catch(() => {});

    let pct = 0;
    const timer = setInterval(() => {
      pct += Math.floor(11 + Math.random() * 14);
      if (pct >= 100) {
        pct = 100;
        setProgress(100);
        clearInterval(timer);
        setTimeout(() => {
          setIsGenerating(false);
          setIconKind(detected);
          setCustomBrand(inferredBrand);
          if (fetchedConcepts.length > 0) {
            setAiConcepts(fetchedConcepts);
            setActiveConceptIdx(0);
            setUseAiImageView(true);
          }
          showNotice("4 AI Logo Concepts Generated Successfully");
          if (!isPro) {
            const updated = freeUsed + 1;
            setFreeUsed(updated);
            localStorage.setItem("nexvora_logo_used", String(updated));
          }
        }, 280);
      } else {
        setProgress(pct);
      }
    }, 105);
  };

  const handleRandomPrompt = () => {
    const next = QUICK_PROMPTS[Math.floor(Math.random() * QUICK_PROMPTS.length)];
    setPrompt(next);
    setCustomBrand(extractBrandFromPrompt(next, ""));
    setIconKind(detectIconKind(next));
  };

  const handleSelectTemplate = (tpl: LogoTemplateItem) => {
    if (tpl.proOnly && !isPro) {
      setShowUpgradeModal(true);
      return;
    }
    setIconKind(tpl.icon);
    setCustomBrand(tpl.name);
    setTagline(tpl.tagline);
    setThemeIdx(tpl.themeIdx);
    setVariantIdx(tpl.variantIdx);
    setFrameStyle(tpl.frameStyle);
    setFontStyle(tpl.fontStyle);
    setUseAiImageView(false);
    showNotice(`Loaded Template #${tpl.index}: ${tpl.name}`);
  };

  const addOverlayElement = (kind: OverlayElement["kind"]) => {
    setOverlays((prev) => [
      ...prev,
      {
        id: `el-${Date.now()}`,
        kind,
        x: 70 + (prev.length % 4) * 90,
        y: 70 + (prev.length % 3) * 40,
        scale: 1,
      },
    ]);
  };

  const buildExtraOverlaySvg = () => {
    return overlays
      .map((el) => {
        if (el.kind === "star") {
          return `<path d="M${el.x} ${el.y - 16} L${el.x + 4} ${el.y - 4} L${el.x + 16} ${el.y} L${el.x + 4} ${el.y + 4} L${el.x} ${el.y + 16} L${el.x - 4} ${el.y + 4} L${el.x - 16} ${el.y} L${el.x - 4} ${el.y - 4} Z" fill="${theme.primary}" opacity="0.85"/>`;
        }
        if (el.kind === "ring") {
          return `<circle cx="${el.x}" cy="${el.y}" r="22" fill="none" stroke="${theme.secondary}" stroke-width="2.2" opacity="0.75"/>`;
        }
        if (el.kind === "badge") {
          return `<rect x="${el.x - 32}" y="${el.y - 12}" width="64" height="24" rx="12" fill="none" stroke="${theme.primary}" stroke-width="1.8" opacity="0.7"/>`;
        }
        return `<line x1="${el.x - 36}" y1="${el.y}" x2="${el.x + 36}" y2="${el.y}" stroke="${theme.primary}" stroke-width="2" opacity="0.7"/>`;
      })
      .join("");
  };

  const previewSvg = buildStudioLogoSvg({
    icon: iconKind,
    brand: resolvedBrand,
    tagline,
    theme,
    variantIdx,
    frameStyle,
    fontStyle,
    transparentBg: false,
    includeBackWatermark: false, // Clean preview!
    extraSvg: buildExtraOverlaySvg(),
  });

  const exportRaster = (format: "png" | "png-transparent" | "jpg") => {
    setShowExportMenu(false);
    const transparent = format === "png-transparent";
    const svg = buildStudioLogoSvg({
      icon: iconKind,
      brand: resolvedBrand,
      tagline,
      theme,
      variantIdx,
      frameStyle,
      fontStyle,
      transparentBg: transparent,
      includeBackWatermark: !isPro, // NEXVORA N Logo at BACK ONLY on Free downloads!
      extraSvg: buildExtraOverlaySvg(),
    });

    const size = isPro ? 2048 : 768;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
    img.onload = () => {
      if (format === "jpg") {
        ctx.fillStyle = theme.bg;
        ctx.fillRect(0, 0, size, size);
      }
      ctx.drawImage(img, 0, 0, size, size);
      URL.revokeObjectURL(url);
      const ext = format === "jpg" ? "jpg" : "png";
      const fileSlug = resolvedBrand.toLowerCase().replace(/\s+/g, "_");
      const filename = `${fileSlug}_logo.${ext}`;
      const a = document.createElement("a");
      a.download = filename;
      a.href = canvas.toDataURL(format === "jpg" ? "image/jpeg" : "image/png", 0.95);
      a.click();

      setDownloadToast(
        `${filename} (${isPro ? "2K Pro · Zero Watermark" : "Free · NEXVORA N Watermark Behind Logo"})`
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
      icon: iconKind,
      brand: resolvedBrand,
      tagline,
      theme,
      variantIdx,
      frameStyle,
      fontStyle,
      transparentBg: true,
      includeBackWatermark: false,
      extraSvg: buildExtraOverlaySvg(),
    });
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
    const slug = resolvedBrand.toLowerCase().replace(/\s+/g, "_");
    const a = document.createElement("a");
    a.download = `${slug}_vector.svg`;
    a.href = url;
    a.click();
    URL.revokeObjectURL(url);
    setDownloadToast(`${slug}_vector.svg — Vector SVG Exported`);
    setTimeout(() => setDownloadToast(null), 4000);
  };

  const handleSaveProject = () => {
    const item: SavedProject = {
      id: `proj-${Date.now()}`,
      name: resolvedBrand,
      tagline,
      icon: iconKind,
      themeIdx,
      variantIdx,
      frameStyle,
      fontStyle,
      savedAt: new Date().toLocaleDateString(),
    };
    const next = [item, ...savedProjects].slice(0, 20);
    setSavedProjects(next);
    localStorage.setItem("nexvora_studio_projects", JSON.stringify(next));
    showNotice("Project Saved to NEXVORA Studio");
  };

  const handleUploadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setUploadedImage(reader.result);
        showNotice("Image added to canvas");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleActivateLicense = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = licenseInput.trim().toUpperCase();
    if (VALID_PRO_KEYS.includes(clean)) {
      const expDate = new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString();
      localStorage.setItem("nexvora_logo_pro", "true");
      localStorage.setItem("nexvora_logo_pro_exp", expDate);
      setIsPro(true);
      setProExpiry(expDate);
      setLicenseMsg("Pro 2-Month Subscription Activated! 1,000+ Logo Library & Zero Watermark unlocked.");
      setTimeout(() => {
        setShowUpgradeModal(false);
        setLicenseMsg(null);
      }, 1400);
    } else {
      setLicenseMsg("Invalid key. Subscribe above (₹1,000 / 2 Months) to receive your key.");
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
          website_type: "NEXVORA STUDIO Pro Subscription (₹1,000 / 2 Months)",
          budget_range: "₹1,000 INR / 2 Months ($12 USD)",
          requirements: `2-Month Pro Subscription request for NEXVORA STUDIO (1,000+ Editable Logo Library + Unlimited AI + Zero Watermark 2K PNG & SVG).`,
        }),
      });
    } catch {}
    setBuySubmitted(true);
  };

  const remainingFree = Math.max(0, FREE_DAILY_LIMIT - freeUsed);

  return (
    <div className="min-h-screen h-screen flex flex-col bg-[#0B0E17] text-white overflow-hidden select-none">
      {/* TOP STUDIO HEADER */}
      <header className="h-13 shrink-0 border-b border-white/10 bg-[#0E121D] px-3 sm:px-5 flex items-center justify-between gap-3 z-40">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/"
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 transition"
            title="Back to NEXVORA Web"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#7047EB] to-[#377DFF] flex items-center justify-center font-display font-bold text-xs shadow-md shrink-0">
            N
          </div>
          <span className="font-display font-semibold text-sm tracking-tight truncate">
            NEXVORA <span className="text-[#60A5FA]">STUDIO</span>
            <span className="hidden md:inline text-slate-400 font-normal ml-2 text-xs">
              Create Without Limits
            </span>
          </span>
        </div>

        {/* Center Plan Status Pill */}
        <div className="hidden lg:flex items-center gap-2 text-[11px] font-mono">
          {isPro ? (
            <span className="px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/40 text-amber-300 flex items-center gap-1.5">
              <Crown className="w-3.5 h-3.5" /> PRO 2-MONTH ACTIVE · 1,080+ LOGOS UNLOCKED
              {proExpiry && ` (til ${new Date(proExpiry).toLocaleDateString()})`}
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setShowUpgradeModal(true)}
              className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 flex items-center gap-2 transition"
            >
              <span>Free: {remainingFree}/{FREE_DAILY_LIMIT} AI left</span>
              <span className="text-amber-300 font-semibold">
                · Pro ₹1,000 / 2 Months ($12) — Unlock 1,000+ Logos
              </span>
            </button>
          )}
        </div>

        {/* Right Controls: Save + Pro + Export Dropdown */}
        <div className="flex items-center gap-2 relative">
          <button
            type="button"
            onClick={handleSaveProject}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-200 text-xs transition"
          >
            <Save className="w-3.5 h-3.5" />
            Save
          </button>

          <button
            type="button"
            onClick={() => setVariantIdx((v) => (v + 3) % 4)}
            className="hidden sm:flex p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
            title="Previous Variation"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setVariantIdx((v) => (v + 1) % 4)}
            className="hidden sm:flex p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
            title="Next Variation"
          >
            <Redo2 className="w-4 h-4" />
          </button>

          {!isPro && (
            <button
              type="button"
              onClick={() => setShowUpgradeModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400/15 border border-amber-300/35 text-amber-300 text-xs font-semibold hover:bg-amber-400/25 transition"
            >
              <Crown className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">₹1,000 / 2 Mo</span>
              <span className="sm:hidden">Pro</span>
            </button>
          )}

          {/* Export Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowExportMenu((s) => !s)}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-[#7047EB] to-[#377DFF] hover:opacity-95 text-white text-xs font-semibold shadow-[0_0_24px_rgba(112,71,235,0.45)] transition"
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
                      : "Free Export · NEXVORA N Behind Logo"}
                  </div>
                  <button
                    type="button"
                    onClick={() => exportRaster("png-transparent")}
                    className="w-full px-3 py-2.5 rounded-lg hover:bg-white/10 flex items-center justify-between text-xs text-slate-200"
                  >
                    <span className="flex items-center gap-2"><FileImage className="w-4 h-4 text-[#60A5FA]" />.PNG (Transparent)</span>
                    <span className="text-[10px] text-slate-400">{isPro ? "2K" : "Free"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => exportRaster("jpg")}
                    className="w-full px-3 py-2.5 rounded-lg hover:bg-white/10 flex items-center justify-between text-xs text-slate-200"
                  >
                    <span className="flex items-center gap-2"><FileImage className="w-4 h-4 text-amber-300" />.JPG (High Quality)</span>
                    <span className="text-[10px] text-slate-400">{isPro ? "2K" : "Free"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => exportRaster("png")}
                    className="w-full px-3 py-2.5 rounded-lg hover:bg-white/10 flex items-center justify-between text-xs text-slate-200"
                  >
                    <span className="flex items-center gap-2"><FileImage className="w-4 h-4 text-emerald-400" />.PNG (Card Background)</span>
                    <span className="text-[10px] text-slate-400">{isPro ? "2K" : "Free"}</span>
                  </button>
                  <div className="my-1 border-t border-white/10" />
                  <button
                    type="button"
                    onClick={exportVectorSvg}
                    className="w-full px-3 py-2.5 rounded-lg hover:bg-white/10 flex items-center justify-between text-xs text-slate-200"
                  >
                    <span className="flex items-center gap-2"><FileCode2 className="w-4 h-4 text-purple-400" />.SVG (Vector)</span>
                    {!isPro ? (
                      <span className="inline-flex items-center gap-1 text-[10px] text-amber-300 font-semibold"><Lock className="w-3 h-3" /> Pro</span>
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
                    className="w-full px-3 py-2.5 rounded-lg hover:bg-white/10 flex items-center justify-between text-xs text-slate-200"
                  >
                    <span className="flex items-center gap-2"><FileText className="w-4 h-4 text-rose-400" />.PDF (Print Ready)</span>
                    {!isPro ? (
                      <span className="inline-flex items-center gap-1 text-[10px] text-amber-300 font-semibold"><Lock className="w-3 h-3" /> Pro</span>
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

      {/* MAIN CANVA-STYLE WORKSPACE */}
      <div className="flex-1 flex min-h-0 relative">
        {/* 1. LEFT ICON RAIL (Canva Style) */}
        <aside className="w-16 shrink-0 border-r border-white/10 bg-[#0D111C] py-3 flex flex-col items-center gap-2 z-20">
          {[
            { id: "library" as SidebarTab, icon: LayoutGrid, label: "1K+ Logos", badge: "PRO" },
            { id: "ai" as SidebarTab, icon: Wand2, label: "AI Logo" },
            { id: "text" as SidebarTab, icon: Type, label: "Text" },
            { id: "elements" as SidebarTab, icon: Shapes, label: "Elements" },
            { id: "uploads" as SidebarTab, icon: Upload, label: "Uploads" },
            { id: "projects" as SidebarTab, icon: FolderKanban, label: "Projects" },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = sidebarTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSidebarTab(tab.id)}
                className={`relative w-13 py-2 rounded-xl flex flex-col items-center gap-1 text-[9px] font-medium transition ${
                  active
                    ? "bg-[#7047EB]/25 text-white border border-[#7047EB]/60"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.badge && !isPro && (
                  <span className="absolute -top-1 -right-0.5 px-1 rounded bg-amber-400 text-[#0B0E17] text-[7px] font-bold">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </aside>

        {/* 2. EXPANDED CANVA DRAWER PANEL (1,000+ Logo Library / AI / Text / Elements / Uploads / Projects) */}
        <aside className="hidden md:flex w-80 shrink-0 border-r border-white/10 bg-[#101522] flex-col min-h-0 z-20">
          {sidebarTab === "library" && (
            <div className="flex flex-col h-full min-h-0">
              <div className="p-3.5 border-b border-white/10 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Crown className="w-3.5 h-3.5 text-amber-300" />
                    1,080+ Logo Library
                  </span>
                  <span className="text-[10px] font-mono text-amber-300">
                    {isPro ? "Unlocked" : "Pro Only"}
                  </span>
                </div>
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={libSearch}
                    onChange={(e) => {
                      setLibSearch(e.target.value);
                      setLibLimit(24);
                    }}
                    placeholder="Search 1,080+ logos (owl, crown, tech...)"
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#7047EB]"
                  />
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {LIBRARY_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setLibCategory(cat);
                        setLibLimit(24);
                      }}
                      className={`shrink-0 px-2.5 py-1 rounded-full text-[10px] font-medium transition ${
                        libCategory === cat
                          ? "bg-[#7047EB] text-white"
                          : "bg-white/5 text-slate-300 hover:bg-white/10"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Paginated Live SVG Grid of 1,080+ Editable Templates */}
              <div className="flex-1 overflow-y-auto p-3 space-y-3">
                <div className="text-[10px] font-mono text-slate-400 flex items-center justify-between">
                  <span>Showing {Math.min(libLimit, filteredTemplates.length)} of {filteredTemplates.length} logos</span>
                  {!isPro && (
                    <button
                      type="button"
                      onClick={() => setShowUpgradeModal(true)}
                      className="text-amber-300 hover:underline font-semibold"
                    >
                      Unlock All →
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {filteredTemplates.slice(0, libLimit).map((tpl) => {
                    const locked = tpl.proOnly && !isPro;
                    const thumbSvg = buildStudioLogoSvg({
                      icon: tpl.icon,
                      brand: tpl.name,
                      tagline: "",
                      theme: STUDIO_THEMES[tpl.themeIdx],
                      variantIdx: tpl.variantIdx,
                      frameStyle: tpl.frameStyle,
                      fontStyle: tpl.fontStyle,
                      transparentBg: false,
                      includeBackWatermark: false,
                    });
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => handleSelectTemplate(tpl)}
                        className="group relative rounded-xl overflow-hidden border border-white/10 hover:border-[#7047EB] bg-[#0B0E17] transition text-left"
                      >
                        <div
                          className="aspect-square w-full"
                          dangerouslySetInnerHTML={{ __html: thumbSvg }}
                        />
                        {locked && (
                          <div className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-full bg-black/80 border border-amber-300/40 text-[8px] font-mono font-bold text-amber-300 flex items-center gap-0.5">
                            <Crown className="w-2.5 h-2.5" /> PRO
                          </div>
                        )}
                        <div className="px-2 py-1.5 bg-[#0D111C] border-t border-white/10 flex items-center justify-between">
                          <span className="text-[10px] font-medium text-slate-200 truncate">
                            {tpl.name}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {libLimit < filteredTemplates.length && (
                  <button
                    type="button"
                    onClick={() => setLibLimit((n) => n + 24)}
                    className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition"
                  >
                    Load More Logos ({filteredTemplates.length - libLimit} remaining)
                  </button>
                )}
              </div>
            </div>
          )}

          {sidebarTab === "ai" && (
            <div className="p-4 space-y-4 overflow-y-auto">
              <div className="text-xs font-bold text-white">16 AI Logo Styles</div>
              <div className="grid grid-cols-2 gap-1.5">
                {AI_LOGO_STYLES.map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setAiStyle(st)}
                    className={`py-1.5 px-2.5 rounded-lg border text-[11px] text-left transition ${
                      aiStyle === st
                        ? "bg-[#7047EB]/30 border-[#7047EB] text-white font-semibold"
                        : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
              <div className="text-xs font-bold text-white pt-2 border-t border-white/10">Vector Symbols</div>
              <div className="grid grid-cols-3 gap-2">
                {(["owl", "crown", "eagle", "diamond", "mountain", "tech", "lion", "leaf", "lotus", "flame", "rocket", "building", "shield", "orbit", "monogram"] as IconKind[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => {
                      setIconKind(k);
                      setUseAiImageView(false);
                    }}
                    className={`py-2 px-2 rounded-xl border text-[11px] capitalize transition ${
                      iconKind === k
                        ? "bg-[#7047EB]/25 border-[#7047EB] text-white font-semibold"
                        : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    {k}
                  </button>
                ))}
              </div>
              <div className="space-y-2 pt-2 border-t border-white/10">
                <div className="text-[11px] font-mono uppercase text-slate-400">Color Palettes</div>
                <div className="grid grid-cols-2 gap-2">
                  {STUDIO_THEMES.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setThemeIdx(idx)}
                      className={`p-2 rounded-xl border flex items-center gap-2 text-[11px] transition ${
                        themeIdx === idx ? "border-[#60A5FA] bg-white/15" : "border-white/10 bg-white/5"
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-white/30"
                        style={{ background: `linear-gradient(135deg, ${t.primary}, ${t.secondary})` }}
                      />
                      <span className="truncate">{t.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {sidebarTab === "text" && (
            <div className="p-4 space-y-4 overflow-y-auto">
              <div className="text-xs font-bold text-white">Typography &amp; Brand Text</div>
              <div>
                <label className="text-[10px] font-mono uppercase text-slate-400">Brand Name</label>
                <input
                  type="text"
                  value={customBrand}
                  onChange={(e) => setCustomBrand(e.target.value)}
                  className="mt-1 w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[10px] font-mono uppercase text-slate-400">Tagline / Subtitle</label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="e.g. CREATE WITHOUT LIMITS"
                  className="mt-1 w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[10px] font-mono uppercase text-slate-400">Font Style</label>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {(["sans", "serif", "mono"] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFontStyle(f)}
                      className={`py-2 rounded-xl border text-xs capitalize ${
                        fontStyle === f ? "bg-[#7047EB] border-[#7047EB] text-white" : "bg-white/5 border-white/10 text-slate-300"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-[10px] font-mono uppercase text-slate-400">Emblem Frame</label>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {(["none", "circle", "hex", "square", "badge"] as const).map((fr) => (
                    <button
                      key={fr}
                      type="button"
                      onClick={() => setFrameStyle(fr)}
                      className={`py-2 rounded-xl border text-[11px] capitalize ${
                        frameStyle === fr ? "bg-[#377DFF] border-[#377DFF] text-white" : "bg-white/5 border-white/10 text-slate-300"
                      }`}
                    >
                      {fr}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {sidebarTab === "elements" && (
            <div className="p-4 space-y-4 overflow-y-auto">
              <div className="text-xs font-bold text-white">Canvas Format (Canva Sizes)</div>
              <div className="space-y-1.5">
                {CANVAS_FORMATS.map((fmt) => (
                  <button
                    key={fmt.id}
                    type="button"
                    onClick={() => setCanvasFormat(fmt)}
                    className={`w-full px-3 py-2 rounded-xl border text-left text-xs transition ${
                      canvasFormat.id === fmt.id
                        ? "bg-[#7047EB]/25 border-[#7047EB] text-white"
                        : "bg-white/5 border-white/10 text-slate-300"
                    }`}
                  >
                    {fmt.label}
                  </button>
                ))}
              </div>
              <div className="pt-3 border-t border-white/10 space-y-2">
                <div className="text-xs font-bold text-white">Add Vector Elements</div>
                <div className="grid grid-cols-2 gap-2">
                  {(["star", "ring", "badge", "line"] as const).map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => addOverlayElement(k)}
                      className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs capitalize flex items-center justify-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5 text-[#60A5FA]" /> {k}
                    </button>
                  ))}
                </div>
                {overlays.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setOverlays([])}
                    className="w-full py-2 rounded-xl bg-rose-500/15 text-rose-300 text-xs"
                  >
                    Clear Added Elements ({overlays.length})
                  </button>
                )}
              </div>
            </div>
          )}

          {sidebarTab === "uploads" && (
            <div className="p-4 space-y-4">
              <div className="text-xs font-bold text-white">Upload Custom Asset</div>
              <label className="block w-full py-8 px-4 rounded-2xl border-2 border-dashed border-white/20 hover:border-[#7047EB] text-center cursor-pointer transition">
                <Upload className="w-6 h-6 mx-auto text-[#60A5FA] mb-2" />
                <div className="text-xs font-semibold text-white">Click to Upload PNG / JPG / SVG</div>
                <input type="file" accept="image/*" onChange={handleUploadFile} className="hidden" />
              </label>
              {uploadedImage && (
                <div className="space-y-2">
                  <img src={uploadedImage} alt="Uploaded" className="w-full h-32 object-contain rounded-xl bg-black/40 p-2" />
                  <button
                    type="button"
                    onClick={() => setUploadedImage(null)}
                    className="w-full py-2 rounded-xl bg-white/10 text-xs text-slate-300"
                  >
                    Remove Uploaded Overlay
                  </button>
                </div>
              )}
            </div>
          )}

          {sidebarTab === "projects" && (
            <div className="p-4 space-y-3 overflow-y-auto">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white">Saved Projects ({savedProjects.length})</span>
                <button
                  type="button"
                  onClick={handleSaveProject}
                  className="px-2.5 py-1 rounded-lg bg-[#7047EB] text-[10px] font-semibold"
                >
                  + Save Current
                </button>
              </div>
              {savedProjects.length === 0 ? (
                <p className="text-xs text-slate-400">No saved projects yet. Click Save to store your logo design.</p>
              ) : (
                savedProjects.map((proj) => (
                  <div
                    key={proj.id}
                    className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setCustomBrand(proj.name);
                        setTagline(proj.tagline);
                        setIconKind(proj.icon);
                        setThemeIdx(proj.themeIdx);
                        setVariantIdx(proj.variantIdx);
                        setFrameStyle(proj.frameStyle);
                        setFontStyle(proj.fontStyle);
                        showNotice(`Reopened "${proj.name}"`);
                      }}
                      className="text-left flex-1 min-w-0"
                    >
                      <div className="text-xs font-semibold text-white truncate">{proj.name}</div>
                      <div className="text-[10px] text-slate-400">{proj.savedAt}</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const next = savedProjects.filter((p) => p.id !== proj.id);
                        setSavedProjects(next);
                        localStorage.setItem("nexvora_studio_projects", JSON.stringify(next));
                      }}
                      className="p-1.5 text-slate-400 hover:text-rose-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          )}
        </aside>

        {/* 3. CENTER INTERACTIVE BLUEPRINT CANVAS + VORTEX + FLOATING PROMPT BAR */}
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
          {/* Pixel Ruler */}
          <div className="w-full h-5 border-b border-white/10 bg-[#0D111C]/90 px-4 flex items-center justify-between text-[9px] font-mono text-slate-500 shrink-0">
            {["0", "50", "100", "150", "200", "250", "300", "350", "400", "450", "500"].map((n) => (
              <span key={n}>{n}</span>
            ))}
            <button
              type="button"
              onClick={() => setShowGrid((g) => !g)}
              className="text-slate-400 hover:text-white flex items-center gap-1"
            >
              <Grid3X3 className="w-3 h-3" /> Grid
            </button>
          </div>

          {/* Green Toast */}
          <AnimatePresence>
            {successToast && (
              <motion.div
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                className="absolute top-8 left-1/2 -translate-x-1/2 z-30 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-400/45 text-emerald-300 text-xs font-semibold backdrop-blur-md shadow-xl"
              >
                <CheckCircle2 className="w-4 h-4" />
                {successToast}
              </motion.div>
            )}
          </AnimatePresence>

          {/* CENTER STAGE */}
          <div className="flex-1 w-full flex items-center justify-center p-4 sm:p-6 relative min-h-0">
            {isGenerating ? (
              <div className="relative w-full max-w-[420px] aspect-square flex items-center justify-center">
                <canvas ref={vortexCanvasRef} className="w-full h-full rounded-3xl" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-28 h-28 rounded-full bg-[#0B0E17]/85 border-2 border-[#60A5FA] shadow-[0_0_50px_rgba(96,165,250,0.65)] flex flex-col items-center justify-center">
                    <span className="font-display text-2xl font-bold">{progress}%</span>
                    <span className="text-[9px] font-mono uppercase tracking-widest text-[#60A5FA]">
                      AI Vector
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3 w-full">
                <motion.div
                  key={`${iconKind}-${themeIdx}-${variantIdx}-${frameStyle}-${fontStyle}-${resolvedBrand}-${activeConceptIdx}-${useAiImageView}`}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35 }}
                  className={`relative w-full ${canvasFormat.aspect} rounded-2xl overflow-hidden border border-white/15 shadow-[0_30px_90px_-15px_rgba(0,0,0,0.8)]`}
                  style={{ backgroundColor: theme.bg }}
                >
                  {useAiImageView && aiConcepts[activeConceptIdx] && !aiConcepts[activeConceptIdx].failed ? (
                    <img
                      src={aiConcepts[activeConceptIdx].aiImageUrl}
                      alt={`${resolvedBrand} AI Logo Concept`}
                      onError={() => {
                        setAiConcepts((prev) =>
                          prev.map((c, idx) => (idx === activeConceptIdx ? { ...c, failed: true } : c))
                        );
                        setUseAiImageView(false);
                      }}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full" dangerouslySetInnerHTML={{ __html: previewSvg }} />
                  )}
                  {uploadedImage && (
                    <img
                      src={uploadedImage}
                      alt="Uploaded asset"
                      className="absolute top-4 right-4 w-16 h-16 object-contain rounded-lg shadow-lg pointer-events-none"
                    />
                  )}
                  {!isPro && (
                    <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/70 border border-white/10 text-[9px] font-mono text-slate-300">
                      Free Download adds NEXVORA N behind logo
                    </div>
                  )}
                </motion.div>

                {/* 4 Generated AI Concepts Strip */}
                {aiConcepts.length > 0 && (
                  <div className="flex items-center gap-2">
                    {aiConcepts.map((c, idx) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setActiveConceptIdx(idx);
                          setVariantIdx(idx);
                          setUseAiImageView(!c.failed);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-mono border transition ${
                          activeConceptIdx === idx
                            ? "bg-[#7047EB] border-[#A78BFA] text-white"
                            : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                        }`}
                      >
                        Concept 0{idx + 1}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setUseAiImageView((v) => !v)}
                      className="px-3 py-1.5 rounded-lg text-[10px] font-mono bg-white/10 hover:bg-white/20 text-blue-200 border border-white/15"
                    >
                      {useAiImageView ? "Switch to Vector Editor" : "View AI Render"}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* BOTTOM FLOATING PROMPT BAR */}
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
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#7047EB] to-[#377DFF] text-white text-xs sm:text-sm font-semibold shadow-lg transition shrink-0 flex items-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4" />
                  {isGenerating ? `${progress}%` : "Generate"}
                </button>
              </div>
              <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between gap-2 overflow-x-auto">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleRandomPrompt}
                    className="shrink-0 px-2.5 py-1 rounded-lg bg-[#7047EB]/25 border border-[#7047EB]/50 text-[10px] text-purple-200 font-semibold hover:bg-[#7047EB]/40"
                  >
                    🎲 Random
                  </button>
                  {QUICK_PROMPTS.slice(0, 3).map((qp) => (
                    <button
                      key={qp}
                      type="button"
                      onClick={() => setPrompt(qp)}
                      className="shrink-0 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/12 text-[10px] text-slate-300"
                    >
                      {qp.slice(0, 34)}{qp.length > 34 ? "…" : ""}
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

          {/* Download Complete Toast */}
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
      </div>

      {/* PRO 2-MONTH SUBSCRIPTION MODAL (₹1,000 / 2 Months · $12 USD) */}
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
              className="w-full max-w-lg rounded-3xl bg-[#111522] border border-white/15 p-7 sm:p-8 space-y-5 shadow-2xl"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-amber-300">
                    <Crown className="w-3.5 h-3.5" /> NEXVORA STUDIO PRO
                  </span>
                  <h2 className="font-serif text-3xl mt-1">
                    Unlock 1,000+ Logos &amp; Zero Watermark
                  </h2>
                  <p className="text-sm text-slate-300 mt-1">
                    Subscription: <strong className="text-white">₹1,000 / 2 Months</strong>{" "}
                    (<strong className="text-blue-300">$12 USD / 2 Months</strong>)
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

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200 bg-white/5 rounded-2xl p-4 border border-white/10">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> 1,080+ Canva-Style Editable Logos</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> 100% Zero Watermark Downloads</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Unlimited AI Logo Generations</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> 2048px HD PNG, JPG &amp; Vector SVG</li>
              </ul>

              {buySubmitted ? (
                <div className="rounded-2xl bg-emerald-500/15 border border-emerald-400/30 p-5 text-center space-y-2">
                  <ShieldCheck className="w-8 h-8 text-emerald-400 mx-auto" />
                  <div className="font-bold text-base">2-Month Pro Request Sent!</div>
                  <p className="text-xs text-slate-300">
                    We received your ₹1,000 / 2 Months Pro subscription request. Check your email from <strong>kaustubh.dev05@gmail.com</strong> for your instant activation key.
                  </p>
                </div>
              ) : (
                <form onSubmit={handlePurchaseRequest} className="space-y-3">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    1. Start 2-Month Pro Subscription (₹1,000 / $12 USD)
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
                    Subscribe Pro — ₹1,000 / 2 Months ($12)
                  </button>
                </form>
              )}

              <form onSubmit={handleActivateLicense} className="pt-4 border-t border-white/10 space-y-2.5">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-[#60A5FA]" />
                  2. Already Subscribed? Enter Pro Key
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
                    className="px-5 py-2.5 rounded-xl bg-[#7047EB] text-white text-xs font-bold hover:opacity-90 transition"
                  >
                    Activate
                  </button>
                </div>
                {licenseMsg && <p className="text-xs text-emerald-300 pt-1">{licenseMsg}</p>}
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
