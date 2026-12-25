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
  Grid3X3,
  ChevronDown,
  FileImage,
  FileCode2,
  Trash2,
  CheckCircle2,
  LayoutGrid,
  Upload,
  FolderKanban,
  Search,
  Save,
  Heart,
  Clock,
  RotateCcw,
  Film,
} from "lucide-react";
import {
  CATEGORIES_20,
  CINEMA_3D_PALETTES,
  getAll1000Cinema3DLogos,
  buildCinema3DEmblemSvg,
  type Cinema3DTemplate,
} from "@/lib/cinema3dLibrary";

const QUICK_PROMPTS = [
  "Create a luxury golden lion logo for a clothing brand named ROYAL",
  "Create a neon purple and blue gaming mascot logo named NEXVORA GAMING",
  "Create a molten gold phoenix esports logo named PHOENIX",
  "Create a cyber electric blue wolf AI tech logo named APEX AI",
  "Create an imperial golden crown perfume logo named SOVEREIGN",
];

const AI_LOGO_STYLES = [
  "3D Gold Luxury", "Neon Gaming", "Molten Fire", "Cyber Electric",
  "Emerald Luxe", "Platinum Chrome", "Imperial Rose", "Royal Violet",
] as const;

const FREE_DAILY_LIMIT = 3;
const VALID_PRO_KEYS = ["NEXVORA-PRO-2026", "NEXVORA1000", "KAUSTUBH-PRO"];

type SidebarTab = "library" | "edit" | "ai" | "uploads" | "projects";
type LibraryView = "all" | "favorites" | "recent";

interface SavedProject {
  id: string;
  templateId: string;
  brandText: string;
  subText: string;
  paletteIdx: number;
  scale: number;
  offsetX: number;
  offsetY: number;
  rotation: number;
  savedAt: string;
}

export function NexvoraLogoStudioClient() {
  // All 1,000 High-Graphic 3D Animated Logos (20 Categories × 50 Designs)
  const all1000Logos = useMemo(() => getAll1000Cinema3DLogos(), []);
  const [activeTemplate, setActiveTemplate] = useState<Cinema3DTemplate>(all1000Logos[50]); // ROYAL Golden Lion 3D default!

  // Sidebar & Library Filters
  const [sidebarTab, setSidebarTab] = useState<SidebarTab>("library");
  const [showFullLibraryModal, setShowFullLibraryModal] = useState(false);
  const [libView, setLibView] = useState<LibraryView>("all");
  const [libSearch, setLibSearch] = useState("");
  const [libCategory, setLibCategory] = useState("all");
  const [libStyle, setLibStyle] = useState("All");
  const [libLimit, setLibLimit] = useState(24);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [recentIds, setRecentIds] = useState<string[]>([]);

  // Live 3D Editor Controls
  const [brandText, setBrandText] = useState("ROYAL");
  const [subText, setSubText] = useState("LUXURY COUTURE");
  const [paletteIdx, setPaletteIdx] = useState<number>(0);
  const [scale, setScale] = useState(1);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [animateLive, setAnimateLive] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [savedProjects, setSavedProjects] = useState<SavedProject[]>([]);

  // AI Prompt Generator State
  const [prompt, setPrompt] = useState(QUICK_PROMPTS[0]);
  const [aiStyle, setAiStyle] = useState<string>(AI_LOGO_STYLES[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [successToast, setSuccessToast] = useState<string | null>(null);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  // Free Limit & Pro 2-Month Subscription (₹1,000 / 2 Months · $12 USD)
  const [isPro, setIsPro] = useState(false);
  const [proExpiry, setProExpiry] = useState<string | null>(null);
  const [freeUsed, setFreeUsed] = useState(0);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [licenseInput, setLicenseInput] = useState("");
  const [licenseMsg, setLicenseMsg] = useState<string | null>(null);
  const [buyEmail, setBuyEmail] = useState("");
  const [buyName, setBuyName] = useState("");
  const [buySubmitted, setBuySubmitted] = useState(false);

  const fxCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const vortexCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const activePalette = CINEMA_3D_PALETTES[paletteIdx] || CINEMA_3D_PALETTES[0];

  const showNotice = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(null), 3200);
  };

  useEffect(() => {
    const proSaved = localStorage.getItem("nexvora_logo_pro") === "true";
    const exp = localStorage.getItem("nexvora_logo_pro_exp");
    if (proSaved && (!exp || new Date(exp).getTime() > Date.now())) {
      setIsPro(true);
      setProExpiry(exp);
    }
    const today = new Date().toISOString().slice(0, 10);
    if (localStorage.getItem("nexvora_logo_day") === today) {
      setFreeUsed(Number(localStorage.getItem("nexvora_logo_used") || "0"));
    } else {
      localStorage.setItem("nexvora_logo_day", today);
      localStorage.setItem("nexvora_logo_used", "0");
    }
    try {
      setFavoriteIds(JSON.parse(localStorage.getItem("nexvora_fav_3d") || "[]"));
      setRecentIds(JSON.parse(localStorage.getItem("nexvora_recent_3d") || "[]"));
      setSavedProjects(JSON.parse(localStorage.getItem("nexvora_studio_3d_projects") || "[]"));
    } catch {}
  }, []);

  // 60fps Live Animated Sweeping Golden/Neon Light Ribbon + Embers + Star Flare Overlay
  useEffect(() => {
    if (!animateLive || isGenerating || !fxCanvasRef.current) return;
    const canvas = fxCanvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    const W = (canvas.width = 560);
    const H = (canvas.height = 560);
    const cx = W / 2;
    const cy = H * 0.43;

    const colors = [activePalette.glow, activePalette.accent, activePalette.g1, "#FFFFFF"];
    const embers = Array.from({ length: 60 }, (_, i) => ({
      angle: Math.random() * Math.PI * 2,
      rx: 105 + Math.random() * 155,
      ry: 55 + Math.random() * 85,
      speed: (0.008 + Math.random() * 0.015) * (i % 2 === 0 ? 1 : -1),
      size: 1.2 + Math.random() * 2.4,
      color: colors[i % colors.length],
      alpha: 0.35 + Math.random() * 0.65,
    }));

    let tick = 0;
    const draw = () => {
      tick += 0.026;
      ctx.clearRect(0, 0, W, H);

      // Sweeping Orbital Light Ribbon
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.2 + Math.sin(tick * 0.6) * 0.05);
      ctx.beginPath();
      ctx.ellipse(0, 12, 220, 82, 0, tick, tick + Math.PI * 1.15);
      ctx.strokeStyle = colors[0];
      ctx.lineWidth = 3.2;
      ctx.shadowColor = colors[0];
      ctx.shadowBlur = 22;
      ctx.globalAlpha = 0.68;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(0, 12, 194, 68, 0, tick + Math.PI, tick + Math.PI * 2.05);
      ctx.strokeStyle = colors[1];
      ctx.lineWidth = 2.2;
      ctx.shadowColor = colors[1];
      ctx.shadowBlur = 18;
      ctx.globalAlpha = 0.55;
      ctx.stroke();
      ctx.restore();

      // Floating Glowing Sparks
      for (const e of embers) {
        e.angle += e.speed;
        const x = cx + Math.cos(e.angle) * e.rx;
        const y = cy + Math.sin(e.angle) * e.ry;
        ctx.beginPath();
        ctx.arc(x, y, e.size, 0, Math.PI * 2);
        ctx.fillStyle = e.color;
        ctx.shadowColor = e.color;
        ctx.shadowBlur = 10;
        ctx.globalAlpha = e.alpha * (0.6 + 0.4 * Math.sin(tick * 3 + e.angle));
        ctx.fill();
      }

      // Pulsing Diamond Star Flare under Brand Typography
      const flareScale = 0.85 + 0.25 * Math.sin(tick * 2.6);
      ctx.save();
      ctx.translate(cx, H * 0.925);
      ctx.scale(flareScale, flareScale);
      const grad = ctx.createRadialGradient(0, 0, 1, 0, 0, 32);
      grad.addColorStop(0, "#FFFFFF");
      grad.addColorStop(0.32, colors[0]);
      grad.addColorStop(1, "transparent");
      ctx.fillStyle = grad;
      ctx.globalAlpha = 0.92;
      ctx.beginPath();
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, [animateLive, isGenerating, activePalette]);

  // Vortex Animation during AI Generation
  useEffect(() => {
    if (!isGenerating || !vortexCanvasRef.current) return;
    const canvas = vortexCanvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animId = 0;
    const w = (canvas.width = 480);
    const h = (canvas.height = 480);
    const particles = Array.from({ length: 120 }, (_, i) => ({
      angle: (i / 120) * Math.PI * 2 * 3,
      radius: 40 + Math.random() * 190,
      speed: 0.045 + Math.random() * 0.05,
      size: 1.3 + Math.random() * 2.2,
      color: i % 3 === 0 ? "#FACC15" : i % 3 === 1 ? "#A855F7" : "#38BDF8",
    }));
    const draw = () => {
      ctx.fillStyle = "rgba(5, 6, 10, 0.24)";
      ctx.fillRect(0, 0, w, h);
      for (const p of particles) {
        p.angle += p.speed;
        p.radius = p.radius > 24 ? p.radius - 1.5 : 200;
        ctx.beginPath();
        ctx.arc(w / 2 + Math.cos(p.angle) * p.radius, h / 2 + Math.sin(p.angle) * p.radius, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, [isGenerating]);

  const availableStyles = ["All", "3D Emblem", "Neon Mascot", "Royal Crest", "Cyber Shield", "Metallic Badge"];

  const filteredTemplates = useMemo(() => {
    const q = libSearch.trim().toLowerCase();
    let list = all1000Logos;

    if (libView === "favorites") {
      const favSet = new Set(favoriteIds);
      list = list.filter((t) => favSet.has(t.id));
    } else if (libView === "recent") {
      const byId = new Map(list.map((t) => [t.id, t]));
      list = recentIds.map((id) => byId.get(id)).filter(Boolean) as Cinema3DTemplate[];
    }

    return list.filter((t) => {
      if (libCategory !== "all" && t.categorySlug !== libCategory) return false;
      if (libStyle !== "All" && t.style !== libStyle) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.defaultBrand.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.emblem.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q)
      );
    });
  }, [all1000Logos, libView, favoriteIds, recentIds, libCategory, libStyle, libSearch]);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavoriteIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev];
      localStorage.setItem("nexvora_fav_3d", JSON.stringify(next));
      return next;
    });
  };

  const selectTemplate = (tpl: Cinema3DTemplate) => {
    if (tpl.proOnly && !isPro) {
      setShowUpgradeModal(true);
      return;
    }
    setActiveTemplate(tpl);
    setBrandText(tpl.defaultBrand);
    setSubText(tpl.defaultSub);
    setPaletteIdx(tpl.paletteIdx);
    setScale(1);
    setOffsetX(0);
    setOffsetY(0);
    setRotation(0);
    setShowFullLibraryModal(false);

    setRecentIds((prev) => {
      const next = [tpl.id, ...prev.filter((x) => x !== tpl.id)].slice(0, 30);
      localStorage.setItem("nexvora_recent_3d", JSON.stringify(next));
      return next;
    });
    showNotice(`Loaded ${tpl.id} · ${tpl.name}`);
  };

  // Match natural language prompt to one of our 1,000 High-Graphic 3D Animated Logos!
  const handleAiGenerate = () => {
    if (!prompt.trim()) return;
    if (!isPro && freeUsed >= FREE_DAILY_LIMIT) {
      setShowUpgradeModal(true);
      return;
    }
    setShowExportMenu(false);
    setIsGenerating(true);
    setProgress(0);

    const p = prompt.toLowerCase();
    const matched =
      all1000Logos.find(
        (t) =>
          (p.includes("lion") && t.emblem === "royal-lion") ||
          ((p.includes("gaming") || p.includes("assassin") || p.includes("ninja")) && t.emblem === "neon-assassin") ||
          ((p.includes("phoenix") || p.includes("eagle")) && t.emblem === "molten-phoenix") ||
          (p.includes("wolf") && t.emblem === "cyber-wolf") ||
          (p.includes("owl") && t.emblem === "royal-owl") ||
          (p.includes("crown") && t.emblem === "imperial-crown") ||
          (p.includes("dragon") && t.emblem === "armored-dragon") ||
          ((p.includes("build") || p.includes("estate")) && t.emblem === "skyline-tower")
      ) || all1000Logos[Math.floor(Math.random() * 20) * 50];

    // Extract custom brand name if user wrote "named X"
    const namedMatch = prompt.match(/named\s+([A-Za-z0-9\s]{2,18})/i);
    const nextBrand = namedMatch ? namedMatch[1].trim().toUpperCase() : matched.defaultBrand;

    let pct = 0;
    const timer = setInterval(() => {
      pct += Math.floor(12 + Math.random() * 14);
      if (pct >= 100) {
        pct = 100;
        setProgress(100);
        clearInterval(timer);
        setTimeout(() => {
          setIsGenerating(false);
          setActiveTemplate(matched);
          setBrandText(nextBrand);
          setSubText(matched.defaultSub);
          setPaletteIdx(AI_LOGO_STYLES.indexOf(aiStyle as (typeof AI_LOGO_STYLES)[number]) % CINEMA_3D_PALETTES.length);
          showNotice("High-Graphic 3D Animated Logo Generated!");
          if (!isPro) {
            const updated = freeUsed + 1;
            setFreeUsed(updated);
            localStorage.setItem("nexvora_logo_used", String(updated));
          }
        }, 250);
      } else {
        setProgress(pct);
      }
    }, 95);
  };

  // Clean Preview SVG (Zero Watermark during Preview!)
  const liveStageSvg = useMemo(() => {
    return buildCinema3DEmblemSvg({
      template: activeTemplate,
      brandText,
      subText,
      paletteOverride: activePalette,
      includeText: true,
      includeBackWatermark: false,
      scale,
      offsetX,
      offsetY,
      rotation,
      transparentBg: false,
    });
  }, [activeTemplate, brandText, subText, activePalette, scale, offsetX, offsetY, rotation]);

  // Export PNG / Transparent PNG / JPG
  // Free Download -> NEXVORA N Logo watermark BEHIND the 3D artwork!
  // Pro Subscription (₹1,000 / 2 Months) -> Zero Watermark, 2048px Ultra-HD!
  const exportRaster = (format: "png" | "png-transparent" | "jpg") => {
    setShowExportMenu(false);
    const transparent = format === "png-transparent";
    const svg = buildCinema3DEmblemSvg({
      template: activeTemplate,
      brandText,
      subText,
      paletteOverride: activePalette,
      includeText: true,
      includeBackWatermark: !isPro, // Watermark at BACK ONLY on Free downloads!
      scale,
      offsetX,
      offsetY,
      rotation,
      transparentBg: transparent,
    });

    const sz = isPro ? 2048 : 900;
    const canvas = document.createElement("canvas");
    canvas.width = sz;
    canvas.height = sz;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
    img.onload = () => {
      if (format === "jpg") {
        ctx.fillStyle = activePalette.bg;
        ctx.fillRect(0, 0, sz, sz);
      }
      ctx.drawImage(img, 0, 0, sz, sz);
      URL.revokeObjectURL(url);
      const ext = format === "jpg" ? "jpg" : "png";
      const slug = (brandText || "nexvora").toLowerCase().replace(/[^a-z0-9]+/g, "_");
      const filename = `${slug}_3d_logo.${ext}`;
      const a = document.createElement("a");
      a.download = filename;
      a.href = canvas.toDataURL(format === "jpg" ? "image/jpeg" : "image/png", 0.96);
      a.click();
      setDownloadToast(
        `${filename} (${isPro ? "2K Pro · Zero Watermark" : "Free · NEXVORA N Watermark Behind Logo"})`
      );
      setTimeout(() => setDownloadToast(null), 4500);
    };
    img.src = url;
  };

  const exportSvg = () => {
    setShowExportMenu(false);
    if (!isPro) {
      setShowUpgradeModal(true);
      return;
    }
    const svg = buildCinema3DEmblemSvg({
      template: activeTemplate,
      brandText,
      subText,
      paletteOverride: activePalette,
      includeText: true,
      includeBackWatermark: false,
      scale,
      offsetX,
      offsetY,
      rotation,
      transparentBg: false,
    });
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
    const slug = (brandText || "nexvora").toLowerCase().replace(/[^a-z0-9]+/g, "_");
    const a = document.createElement("a");
    a.download = `${slug}_3d_vector.svg`;
    a.href = url;
    a.click();
    URL.revokeObjectURL(url);
    setDownloadToast(`${slug}_3d_vector.svg — Vector SVG Exported`);
    setTimeout(() => setDownloadToast(null), 4000);
  };

  const handleSaveProject = () => {
    const item: SavedProject = {
      id: `proj-${Date.now()}`,
      templateId: activeTemplate.id,
      brandText,
      subText,
      paletteIdx,
      scale,
      offsetX,
      offsetY,
      rotation,
      savedAt: new Date().toLocaleDateString(),
    };
    const next = [item, ...savedProjects].slice(0, 25);
    setSavedProjects(next);
    localStorage.setItem("nexvora_studio_3d_projects", JSON.stringify(next));
    showNotice("3D Logo Project Saved");
  };

  const handleUploadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setUploadedImage(reader.result);
        showNotice("Uploaded asset added");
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
      setLicenseMsg("Pro 2-Month Subscription Activated! All 1,000 3D Animated Logos unlocked.");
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
          business_name: brandText,
          website_type: "NEXVORA STUDIO Pro (₹1,000 / 2 Months — 1,000 3D Animated Logos)",
          budget_range: "₹1,000 INR / 2 Months ($12 USD)",
          requirements: "2-Month Pro Subscription for NEXVORA STUDIO (All 1,000 High-Graphic 3D Animated Logos + Zero Watermark 2K PNG & SVG).",
        }),
      });
    } catch {}
    setBuySubmitted(true);
  };

  const remainingFree = Math.max(0, FREE_DAILY_LIMIT - freeUsed);

  return (
    <div className="min-h-screen h-screen flex flex-col bg-[#05060A] text-white overflow-hidden select-none">
      {/* TOP BAR */}
      <header className="h-13 shrink-0 border-b border-white/10 bg-[#0B0E17] px-3 sm:px-5 flex items-center justify-between gap-3 z-40">
        <div className="flex items-center gap-3 min-w-0">
          <Link href="/" className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300" title="Back to NEXVORA Web">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#F59E0B] via-[#7047EB] to-[#377DFF] flex items-center justify-center font-display font-bold text-xs shadow-md shrink-0">
            N
          </div>
          <span className="font-display font-semibold text-sm tracking-tight truncate">
            NEXVORA <span className="text-amber-300">3D STUDIO</span>
            <span className="hidden md:inline text-slate-400 font-normal ml-2 text-xs">
              1,000 High-Graphic Animated 3D Logos
            </span>
          </span>
        </div>

        {/* Center Full Library + Plan */}
        <div className="hidden lg:flex items-center gap-2 text-[11px] font-mono">
          <button
            type="button"
            onClick={() => setShowFullLibraryModal(true)}
            className="px-3 py-1 rounded-full bg-amber-400/15 hover:bg-amber-400/25 border border-amber-300/40 text-amber-200 flex items-center gap-1.5 transition"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            Browse All 1,000 3D Logos (20 Categories)
          </button>
          {isPro ? (
            <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 flex items-center gap-1.5">
              <Crown className="w-3.5 h-3.5" /> PRO 2-MO ACTIVE
              {proExpiry && ` (${new Date(proExpiry).toLocaleDateString()})`}
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setShowUpgradeModal(true)}
              className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-amber-300 font-semibold"
            >
              Pro ₹1,000 / 2 Mo ($12)
            </button>
          )}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 relative">
          <button
            type="button"
            onClick={() => setShowFullLibraryModal(true)}
            className="lg:hidden px-2.5 py-1.5 rounded-lg bg-amber-400/20 border border-amber-300/40 text-xs font-semibold text-amber-200"
          >
            1,000 3D Logos
          </button>
          <button
            type="button"
            onClick={() => setAnimateLive((a) => !a)}
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs border transition ${
              animateLive
                ? "bg-[#7047EB]/25 border-[#7047EB] text-purple-200"
                : "bg-white/5 border-white/10 text-slate-400"
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            {animateLive ? "Live FX On" : "FX Off"}
          </button>
          <button
            type="button"
            onClick={handleSaveProject}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-200 text-xs"
          >
            <Save className="w-3.5 h-3.5" /> Save
          </button>

          {/* Export Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowExportMenu((s) => !s)}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-[#7047EB] to-[#377DFF] text-white text-xs font-semibold shadow-lg"
            >
              <Download className="w-3.5 h-3.5" /> Export <ChevronDown className="w-3.5 h-3.5" />
            </button>
            <AnimatePresence>
              {showExportMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  className="absolute right-0 mt-2 w-64 rounded-xl bg-[#131826] border border-white/15 shadow-2xl p-1.5 z-50"
                >
                  <div className="px-3 py-1.5 text-[10px] font-mono uppercase text-slate-400 border-b border-white/10 mb-1">
                    {isPro ? "Pro Export · Zero Watermark" : "Free · NEXVORA N Behind Logo"}
                  </div>
                  <button type="button" onClick={() => exportRaster("png")} className="w-full px-3 py-2.5 rounded-lg hover:bg-white/10 flex items-center justify-between text-xs text-slate-200">
                    <span className="flex items-center gap-2"><FileImage className="w-4 h-4 text-emerald-400" />.PNG (High Quality)</span>
                    <span className="text-[10px] text-slate-400">{isPro ? "2K" : "Free"}</span>
                  </button>
                  <button type="button" onClick={() => exportRaster("png-transparent")} className="w-full px-3 py-2.5 rounded-lg hover:bg-white/10 flex items-center justify-between text-xs text-slate-200">
                    <span className="flex items-center gap-2"><FileImage className="w-4 h-4 text-[#60A5FA]" />.PNG (Transparent)</span>
                    <span className="text-[10px] text-slate-400">{isPro ? "2K" : "Free"}</span>
                  </button>
                  <button type="button" onClick={() => exportRaster("jpg")} className="w-full px-3 py-2.5 rounded-lg hover:bg-white/10 flex items-center justify-between text-xs text-slate-200">
                    <span className="flex items-center gap-2"><FileImage className="w-4 h-4 text-amber-300" />.JPG (Standard)</span>
                    <span className="text-[10px] text-slate-400">{isPro ? "2K" : "Free"}</span>
                  </button>
                  <div className="my-1 border-t border-white/10" />
                  <button type="button" onClick={exportSvg} className="w-full px-3 py-2.5 rounded-lg hover:bg-white/10 flex items-center justify-between text-xs text-slate-200">
                    <span className="flex items-center gap-2"><FileCode2 className="w-4 h-4 text-purple-400" />.SVG (Vector)</span>
                    {!isPro ? <span className="inline-flex items-center gap-1 text-[10px] text-amber-300 font-semibold"><Lock className="w-3 h-3" /> Pro</span> : <span className="text-[10px] text-emerald-400">Unlocked</span>}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* MAIN STUDIO WORKSPACE */}
      <div className="flex-1 flex min-h-0 relative">
        {/* LEFT ICON RAIL */}
        <aside className="w-16 shrink-0 border-r border-white/10 bg-[#0B0E17] py-3 flex flex-col items-center gap-1.5 z-20">
          {[
            { id: "library" as SidebarTab, icon: LayoutGrid, label: "1K 3D" },
            { id: "edit" as SidebarTab, icon: Type, label: "Edit 3D" },
            { id: "ai" as SidebarTab, icon: Wand2, label: "AI Gen" },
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
                className={`w-13 py-2 rounded-xl flex flex-col items-center gap-1 text-[9px] font-medium transition ${
                  active ? "bg-[#7047EB]/25 text-white border border-[#7047EB]/60" : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </aside>

        {/* LEFT DRAWER PANEL */}
        <aside className="hidden md:flex w-84 shrink-0 border-r border-white/10 bg-[#0E121D] flex-col min-h-0 z-20">
          {sidebarTab === "library" && (
            <div className="flex flex-col h-full min-h-0">
              <div className="p-3.5 border-b border-white/10 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    1,000 High-Graphic 3D Logos
                  </span>
                  <button type="button" onClick={() => setShowFullLibraryModal(true)} className="text-[10px] font-mono text-[#60A5FA] hover:underline">
                    Full Grid ↗
                  </button>
                </div>

                {/* All / Fav / Recent */}
                <div className="grid grid-cols-3 gap-1 bg-white/5 p-1 rounded-xl text-[10px]">
                  <button type="button" onClick={() => setLibView("all")} className={`py-1 rounded-lg font-medium ${libView === "all" ? "bg-[#7047EB] text-white" : "text-slate-300"}`}>
                    All (1,000)
                  </button>
                  <button type="button" onClick={() => setLibView("favorites")} className={`py-1 rounded-lg font-medium flex items-center justify-center gap-1 ${libView === "favorites" ? "bg-[#7047EB] text-white" : "text-slate-300"}`}>
                    <Heart className="w-3 h-3" /> Fav ({favoriteIds.length})
                  </button>
                  <button type="button" onClick={() => setLibView("recent")} className={`py-1 rounded-lg font-medium flex items-center justify-center gap-1 ${libView === "recent" ? "bg-[#7047EB] text-white" : "text-slate-300"}`}>
                    <Clock className="w-3 h-3" /> Recent
                  </button>
                </div>

                {/* Search */}
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={libSearch}
                    onChange={(e) => {
                      setLibSearch(e.target.value);
                      setLibLimit(24);
                    }}
                    placeholder="Search 1,000 3D logos (lion, gaming, crown...)"
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#7047EB]"
                  />
                </div>

                {/* 20 Categories + 3D Style Filters */}
                <div className="grid grid-cols-2 gap-1.5">
                  <select
                    value={libCategory}
                    onChange={(e) => {
                      setLibCategory(e.target.value);
                      setLibLimit(24);
                    }}
                    className="px-2 py-1.5 rounded-lg bg-[#05060A] border border-white/15 text-[11px] text-white"
                  >
                    <option value="all">All 20 Categories</option>
                    {CATEGORIES_20.map((c) => (
                      <option key={c.slug} value={c.slug}>{c.name} (50)</option>
                    ))}
                  </select>
                  <select
                    value={libStyle}
                    onChange={(e) => {
                      setLibStyle(e.target.value);
                      setLibLimit(24);
                    }}
                    className="px-2 py-1.5 rounded-lg bg-[#05060A] border border-white/15 text-[11px] text-white"
                  >
                    {availableStyles.map((st) => (
                      <option key={st} value={st}>Style: {st}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 1,000 High-Graphic 3D Previews */}
              <div className="flex-1 overflow-y-auto p-3 space-y-3">
                <div className="text-[10px] font-mono text-slate-400 flex items-center justify-between">
                  <span>Showing {Math.min(libLimit, filteredTemplates.length)} of {filteredTemplates.length}</span>
                  {!isPro && (
                    <button type="button" onClick={() => setShowUpgradeModal(true)} className="text-amber-300 font-semibold hover:underline">
                      Unlock All 1,000 →
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {filteredTemplates.slice(0, libLimit).map((tpl) => {
                    const locked = tpl.proOnly && !isPro;
                    const isFav = favoriteIds.includes(tpl.id);
                    const thumbSvg = buildCinema3DEmblemSvg({ template: tpl, includeText: true });
                    return (
                      <div
                        key={tpl.id}
                        className={`group relative rounded-xl overflow-hidden border transition flex flex-col bg-[#05060A] ${
                          activeTemplate.id === tpl.id ? "border-amber-400 ring-1 ring-amber-400/40" : "border-white/10 hover:border-[#7047EB]"
                        }`}
                      >
                        <div className="relative aspect-square w-full overflow-hidden">
                          <div className="w-full h-full" dangerouslySetInnerHTML={{ __html: thumbSvg }} />
                          <button type="button" onClick={(e) => toggleFavorite(tpl.id, e)} className="absolute top-1.5 left-1.5 p-1 rounded-full bg-black/75">
                            <Heart className={`w-3 h-3 ${isFav ? "fill-rose-500 text-rose-500" : "text-slate-300"}`} />
                          </button>
                          {locked && (
                            <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-full bg-black/85 border border-amber-300/40 text-[8px] font-mono font-bold text-amber-300 flex items-center gap-0.5">
                              <Crown className="w-2.5 h-2.5" /> PRO
                            </span>
                          )}
                        </div>
                        <div className="p-2 bg-[#0B0E17] border-t border-white/10 space-y-1.5">
                          <div className="text-[10px] font-semibold text-white truncate">{tpl.defaultBrand} · {tpl.style}</div>
                          <button
                            type="button"
                            onClick={() => selectTemplate(tpl)}
                            className="w-full py-1.5 rounded-lg bg-[#7047EB]/25 hover:bg-[#7047EB] border border-[#7047EB]/50 text-[10px] font-semibold text-white transition"
                          >
                            Use This Template
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {libLimit < filteredTemplates.length && (
                  <button type="button" onClick={() => setLibLimit((n) => n + 24)} className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200">
                    Load More 3D Logos ({filteredTemplates.length - libLimit} left)
                  </button>
                )}
              </div>
            </div>
          )}

          {/* LIVE 3D EDITOR CONTROLS */}
          {sidebarTab === "edit" && (
            <div className="p-4 space-y-4 overflow-y-auto">
              <div className="text-xs font-bold text-white">Customize 3D Animated Logo</div>
              <div>
                <label className="text-[10px] font-mono uppercase text-slate-400">Brand Name</label>
                <input type="text" value={brandText} onChange={(e) => setBrandText(e.target.value)} className="mt-1 w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-xs text-white" />
              </div>
              <div>
                <label className="text-[10px] font-mono uppercase text-slate-400">Tagline / Subtitle</label>
                <input type="text" value={subText} onChange={(e) => setSubText(e.target.value)} className="mt-1 w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-xs text-white" />
              </div>

              <div className="space-y-2 pt-2 border-t border-white/10">
                <div className="text-[10px] font-mono uppercase text-slate-400">3D Metallic &amp; Neon Lighting</div>
                <div className="grid grid-cols-2 gap-2">
                  {CINEMA_3D_PALETTES.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPaletteIdx(idx)}
                      className={`p-2 rounded-xl border flex items-center gap-2 text-[10px] transition ${
                        paletteIdx === idx ? "border-amber-400 bg-white/15 text-white font-semibold" : "border-white/10 bg-white/5 text-slate-300"
                      }`}
                    >
                      <span className="w-4 h-4 rounded-full border border-white/30 shrink-0" style={{ background: `linear-gradient(135deg, ${p.g1}, ${p.g2}, ${p.g3})` }} />
                      <span className="truncate">{p.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-white/10 text-[10px] font-mono text-slate-300">
                <div>
                  <div className="flex justify-between"><span>Position X</span><span>{offsetX}px</span></div>
                  <input type="range" min={-70} max={70} value={offsetX} onChange={(e) => setOffsetX(Number(e.target.value))} className="w-full accent-[#7047EB]" />
                </div>
                <div>
                  <div className="flex justify-between"><span>Position Y</span><span>{offsetY}px</span></div>
                  <input type="range" min={-60} max={60} value={offsetY} onChange={(e) => setOffsetY(Number(e.target.value))} className="w-full accent-[#7047EB]" />
                </div>
                <div>
                  <div className="flex justify-between"><span>Scale</span><span>{Math.round(scale * 100)}%</span></div>
                  <input type="range" min={0.6} max={1.35} step={0.05} value={scale} onChange={(e) => setScale(Number(e.target.value))} className="w-full accent-[#7047EB]" />
                </div>
                <div>
                  <div className="flex justify-between"><span>Rotation</span><span>{rotation}°</span></div>
                  <input type="range" min={-35} max={35} value={rotation} onChange={(e) => setRotation(Number(e.target.value))} className="w-full accent-[#7047EB]" />
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setScale(1);
                  setOffsetX(0);
                  setOffsetY(0);
                  setRotation(0);
                }}
                className="w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-slate-300 flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset Transform
              </button>
            </div>
          )}

          {/* AI STYLES */}
          {sidebarTab === "ai" && (
            <div className="p-4 space-y-3 overflow-y-auto">
              <div className="text-xs font-bold text-white">AI 3D Lighting Style</div>
              <div className="grid grid-cols-2 gap-1.5">
                {AI_LOGO_STYLES.map((st, idx) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => {
                      setAiStyle(st);
                      setPaletteIdx(idx % CINEMA_3D_PALETTES.length);
                    }}
                    className={`py-2 px-2.5 rounded-lg border text-[11px] text-left transition ${
                      aiStyle === st ? "bg-[#7047EB]/30 border-[#7047EB] text-white font-semibold" : "bg-white/5 border-white/10 text-slate-300"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
              <div className="text-[10px] font-mono text-slate-400 pt-2 border-t border-white/10">
                Free AI Credits: {isPro ? "Unlimited" : `${remainingFree}/${FREE_DAILY_LIMIT} today`}
              </div>
            </div>
          )}

          {/* UPLOADS */}
          {sidebarTab === "uploads" && (
            <div className="p-4 space-y-4">
              <div className="text-xs font-bold text-white">Upload Custom Asset</div>
              <label className="block w-full py-8 px-4 rounded-2xl border-2 border-dashed border-white/20 hover:border-[#7047EB] text-center cursor-pointer">
                <Upload className="w-6 h-6 mx-auto text-[#60A5FA] mb-2" />
                <div className="text-xs font-semibold text-white">Upload PNG / JPG / SVG</div>
                <input type="file" accept="image/*" onChange={handleUploadFile} className="hidden" />
              </label>
              {uploadedImage && (
                <button type="button" onClick={() => setUploadedImage(null)} className="w-full py-2 rounded-xl bg-white/10 text-xs text-slate-300">
                  Remove Uploaded Image
                </button>
              )}
            </div>
          )}

          {/* PROJECTS */}
          {sidebarTab === "projects" && (
            <div className="p-4 space-y-3 overflow-y-auto">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white">Saved Projects ({savedProjects.length})</span>
                <button type="button" onClick={handleSaveProject} className="px-2.5 py-1 rounded-lg bg-[#7047EB] text-[10px] font-semibold">
                  + Save
                </button>
              </div>
              {savedProjects.length === 0 ? (
                <p className="text-xs text-slate-400">No saved projects yet.</p>
              ) : (
                savedProjects.map((p) => (
                  <div key={p.id} className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const found = all1000Logos.find((t) => t.id === p.templateId);
                        if (found) setActiveTemplate(found);
                        setBrandText(p.brandText);
                        setSubText(p.subText);
                        setPaletteIdx(p.paletteIdx);
                        setScale(p.scale);
                        setOffsetX(p.offsetX);
                        setOffsetY(p.offsetY);
                        setRotation(p.rotation);
                        showNotice(`Reopened "${p.brandText}"`);
                      }}
                      className="text-left flex-1 min-w-0"
                    >
                      <div className="text-xs font-semibold text-white truncate">{p.brandText}</div>
                      <div className="text-[10px] text-slate-400">{p.savedAt}</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const next = savedProjects.filter((x) => x.id !== p.id);
                        setSavedProjects(next);
                        localStorage.setItem("nexvora_studio_3d_projects", JSON.stringify(next));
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

        {/* CENTER LIVE 60FPS ANIMATED 3D STAGE */}
        <main
          className="flex-1 relative flex flex-col items-center justify-between overflow-hidden"
          style={{
            backgroundColor: "#05060A",
            backgroundImage: showGrid
              ? "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)"
              : "none",
            backgroundSize: "24px 24px",
          }}
        >
          {/* Top Brand Quick Bar */}
          <div className="w-full h-10 border-b border-white/10 bg-[#0B0E17]/90 px-4 flex items-center justify-between gap-3 text-[11px] shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-mono text-[10px] text-amber-300 shrink-0">
                {activeTemplate.id} · {activeTemplate.category}
              </span>
              <input
                type="text"
                value={brandText}
                onChange={(e) => setBrandText(e.target.value)}
                placeholder="Your Brand Name..."
                className="bg-white/5 border border-white/15 rounded-lg px-2.5 py-1 text-xs text-white w-40 sm:w-52 focus:outline-none focus:border-amber-400"
              />
            </div>
            <button type="button" onClick={() => setShowGrid((g) => !g)} className="text-slate-400 hover:text-white flex items-center gap-1 text-[10px] font-mono">
              <Grid3X3 className="w-3.5 h-3.5" /> Grid
            </button>
          </div>

          {/* Success Toast */}
          <AnimatePresence>
            {successToast && (
              <motion.div
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                className="absolute top-13 left-1/2 -translate-x-1/2 z-30 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-400/45 text-emerald-300 text-xs font-semibold backdrop-blur-md shadow-xl"
              >
                <CheckCircle2 className="w-4 h-4" /> {successToast}
              </motion.div>
            )}
          </AnimatePresence>

          {/* CENTER 3D ANIMATED STAGE */}
          <div className="flex-1 w-full flex items-center justify-center p-4 sm:p-6 relative min-h-0">
            {isGenerating ? (
              <div className="relative w-full max-w-[380px] aspect-square flex items-center justify-center">
                <canvas ref={vortexCanvasRef} className="w-full h-full rounded-3xl" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-28 h-28 rounded-full bg-[#05060A]/90 border-2 border-amber-400 shadow-[0_0_50px_rgba(250,204,21,0.55)] flex flex-col items-center justify-center">
                    <span className="font-display text-2xl font-bold">{progress}%</span>
                    <span className="text-[9px] font-mono uppercase text-amber-300">3D Render</span>
                  </div>
                </div>
              </div>
            ) : (
              <div
                className="relative w-full max-w-[440px] aspect-square rounded-2xl overflow-hidden border border-white/15 shadow-[0_30px_100px_-15px_rgba(0,0,0,0.95)]"
                style={{ backgroundColor: activePalette.bg }}
              >
                {/* Live 60fps Swirling Orbital Ribbon + Sparks + Star Flare */}
                {animateLive && (
                  <canvas
                    ref={fxCanvasRef}
                    className="pointer-events-none absolute inset-0 w-full h-full z-20 mix-blend-screen"
                  />
                )}
                {/* Sculpted High-Graphic 3D Metallic & Neon SVG */}
                <div className="relative z-10 w-full h-full" dangerouslySetInnerHTML={{ __html: liveStageSvg }} />
                {uploadedImage && (
                  <img src={uploadedImage} alt="Uploaded" className="absolute top-3 right-3 z-30 w-14 h-14 object-contain rounded-lg shadow-lg pointer-events-none" />
                )}
                {!isPro && (
                  <div className="absolute bottom-2 right-2 z-30 px-2.5 py-1 rounded-full bg-black/75 border border-white/10 text-[9px] font-mono text-slate-300">
                    Free Download adds NEXVORA N behind logo
                  </div>
                )}
              </div>
            )}
          </div>

          {/* BOTTOM FLOATING AI PROMPT BAR */}
          <div className="w-full max-w-2xl px-4 pb-4 shrink-0 z-20">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAiGenerate();
              }}
              className="rounded-2xl bg-[#111522]/95 border border-white/15 p-2 shadow-2xl backdrop-blur-md"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe your 3D animated logo (e.g. golden lion named ROYAL)..."
                  className="flex-1 bg-transparent px-3 py-1.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#F59E0B] via-[#7047EB] to-[#377DFF] text-white text-xs font-semibold flex items-center gap-1.5 shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {isGenerating ? `${progress}%` : "Generate 3D"}
                </button>
              </div>
              <div className="mt-1.5 pt-1.5 border-t border-white/10 flex items-center justify-between gap-2 overflow-x-auto">
                <div className="flex items-center gap-1.5">
                  <button type="button" onClick={() => setPrompt(QUICK_PROMPTS[Math.floor(Math.random() * QUICK_PROMPTS.length)])} className="shrink-0 px-2 py-0.5 rounded-md bg-amber-400/20 text-[10px] text-amber-200 font-semibold">
                    🎲 Random
                  </button>
                  {QUICK_PROMPTS.slice(0, 2).map((qp) => (
                    <button key={qp} type="button" onClick={() => setPrompt(qp)} className="shrink-0 px-2 py-0.5 rounded-md bg-white/5 hover:bg-white/10 text-[10px] text-slate-300">
                      {qp.slice(0, 36)}…
                    </button>
                  ))}
                </div>
                <button type="button" onClick={() => setPrompt("")} className="p-1 text-slate-500 hover:text-white">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>

          {/* Download Toast */}
          <AnimatePresence>
            {downloadToast && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                className="absolute bottom-5 right-5 z-40 max-w-xs rounded-xl bg-[#131826] border border-emerald-400/40 px-4 py-3 shadow-2xl flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-200">
                  <div className="font-semibold text-white">Download Complete</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{downloadToast}</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* FULL-SCREEN 1,000 HIGH-GRAPHIC 3D LOGO LIBRARY MODAL */}
      <AnimatePresence>
        {showFullLibraryModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-md flex flex-col p-4 sm:p-6"
          >
            <div className="max-w-7xl w-full mx-auto flex-1 flex flex-col bg-[#0E121D] border border-white/15 rounded-3xl overflow-hidden shadow-2xl">
              <div className="p-4 sm:p-5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-amber-300">
                    NEXVORA 1,000 High-Graphic 3D Animated Logo Library
                  </h2>
                  <p className="text-xs text-slate-400">
                    20 Categories × 50 Sculpted 3D Metallic &amp; Neon Logos · Click &quot;Use This Template&quot; to animate &amp; customize
                  </p>
                </div>
                <button type="button" onClick={() => setShowFullLibraryModal(false)} className="p-2 rounded-full bg-white/10 hover:bg-white/20">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 border-b border-white/10 flex flex-wrap items-center gap-2.5 bg-[#090B12]">
                <input
                  type="text"
                  value={libSearch}
                  onChange={(e) => {
                    setLibSearch(e.target.value);
                    setLibLimit(36);
                  }}
                  placeholder="Search 1,000 3D logos (lion, gaming, phoenix, wolf, crown, dragon...)"
                  className="flex-1 min-w-[200px] px-3.5 py-2 rounded-xl bg-white/5 border border-white/15 text-xs text-white"
                />
                <select
                  value={libCategory}
                  onChange={(e) => {
                    setLibCategory(e.target.value);
                    setLibLimit(36);
                  }}
                  className="px-3 py-2 rounded-xl bg-[#05060A] border border-white/15 text-xs text-white"
                >
                  <option value="all">All 20 Categories (1,000)</option>
                  {CATEGORIES_20.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.name} (50)</option>
                  ))}
                </select>
                <select
                  value={libStyle}
                  onChange={(e) => {
                    setLibStyle(e.target.value);
                    setLibLimit(36);
                  }}
                  className="px-3 py-2 rounded-xl bg-[#05060A] border border-white/15 text-xs text-white"
                >
                  {availableStyles.map((st) => (
                    <option key={st} value={st}>Style: {st}</option>
                  ))}
                </select>
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-5">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
                  {filteredTemplates.slice(0, libLimit).map((tpl) => {
                    const locked = tpl.proOnly && !isPro;
                    const isFav = favoriteIds.includes(tpl.id);
                    const thumbSvg = buildCinema3DEmblemSvg({ template: tpl, includeText: true });
                    return (
                      <div key={tpl.id} className="rounded-xl overflow-hidden border border-white/10 hover:border-amber-400 bg-[#05060A] flex flex-col">
                        <div className="relative aspect-square">
                          <div className="w-full h-full" dangerouslySetInnerHTML={{ __html: thumbSvg }} />
                          <button type="button" onClick={(e) => toggleFavorite(tpl.id, e)} className="absolute top-1.5 left-1.5 p-1 rounded-full bg-black/75">
                            <Heart className={`w-3 h-3 ${isFav ? "fill-rose-500 text-rose-500" : "text-slate-300"}`} />
                          </button>
                          {locked && (
                            <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-full bg-black/85 border border-amber-300/40 text-[8px] font-mono font-bold text-amber-300">PRO</span>
                          )}
                        </div>
                        <div className="p-2.5 bg-[#0B0E17] border-t border-white/10 space-y-1.5">
                          <div className="text-[11px] font-semibold text-white truncate">{tpl.defaultBrand}</div>
                          <div className="text-[9px] text-slate-400 truncate">{tpl.category} · {tpl.style}</div>
                          <button
                            type="button"
                            onClick={() => selectTemplate(tpl)}
                            className="w-full py-1.5 rounded-lg bg-[#7047EB] hover:bg-[#5B34D6] text-[10px] font-semibold text-white transition"
                          >
                            Use This Template
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {libLimit < filteredTemplates.length && (
                  <div className="mt-6 text-center">
                    <button type="button" onClick={() => setLibLimit((n) => n + 40)} className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold">
                      Load More 3D Logos ({filteredTemplates.length - libLimit} remaining)
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
                    <Crown className="w-3.5 h-3.5" /> NEXVORA 3D STUDIO PRO
                  </span>
                  <h2 className="font-serif text-3xl mt-1">Unlock All 1,000 3D Animated Logos</h2>
                  <p className="text-sm text-slate-300 mt-1">
                    Subscription: <strong className="text-white">₹1,000 / 2 Months</strong>{" "}
                    (<strong className="text-blue-300">$12 USD / 2 Months</strong>)
                  </p>
                </div>
                <button type="button" onClick={() => setShowUpgradeModal(false)} className="p-2 rounded-full bg-white/10 hover:bg-white/20">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200 bg-white/5 rounded-2xl p-4 border border-white/10">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> All 1,000 High-Graphic 3D Logos</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Zero Watermark Downloads</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Unlimited AI 3D Generations</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> 2K Ultra-HD PNG &amp; Vector SVG</li>
              </ul>

              {buySubmitted ? (
                <div className="rounded-2xl bg-emerald-500/15 border border-emerald-400/30 p-5 text-center space-y-2">
                  <ShieldCheck className="w-8 h-8 text-emerald-400 mx-auto" />
                  <div className="font-bold text-base">2-Month Pro Request Sent!</div>
                  <p className="text-xs text-slate-300">
                    Check your email from <strong>kaustubh.dev05@gmail.com</strong> for your instant Pro Key.
                  </p>
                </div>
              ) : (
                <form onSubmit={handlePurchaseRequest} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input type="text" required value={buyName} onChange={(e) => setBuyName(e.target.value)} placeholder="Your Name" className="px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white" />
                    <input type="email" required value={buyEmail} onChange={(e) => setBuyEmail(e.target.value)} placeholder="Your Email" className="px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white" />
                  </div>
                  <button type="submit" className="w-full py-3.5 rounded-full bg-white text-[#05060A] font-bold text-sm hover:bg-amber-300 transition">
                    Subscribe Pro — ₹1,000 / 2 Months ($12)
                  </button>
                </form>
              )}

              <form onSubmit={handleActivateLicense} className="pt-4 border-t border-white/10 space-y-2.5">
                <div className="text-xs font-mono uppercase text-slate-400 flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-[#60A5FA]" /> Already Subscribed? Enter Pro Key
                </div>
                <div className="flex gap-2">
                  <input type="text" value={licenseInput} onChange={(e) => setLicenseInput(e.target.value)} placeholder="Enter Pro Key" className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white uppercase font-mono" />
                  <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#7047EB] text-white text-xs font-bold">Activate</button>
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
