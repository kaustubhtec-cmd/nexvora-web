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
  Plus,
  Heart,
  Clock,
  RotateCcw,
  Film,
} from "lucide-react";
import {
  LIBRARY_BASE_URL,
  applyEditsToTemplateSvg,
  type LogoLibraryManifest,
  type ManifestTemplate,
} from "@/lib/svgTemplateEditor";
import { STUDIO_THEMES, buildStudioLogoSvg, detectIconKind, type IconKind } from "@/lib/logoLibrary";
import {
  CinematicLogoCanvas,
  CINEMA_LOGO_PRESETS,
  exportCinematicLogoRaster,
  type CinemaLogoPreset,
} from "./CinematicLogoCanvas";

const QUICK_PROMPTS = [
  "minimalist geometric owl logo",
  "Create a luxury golden lion logo for a clothing brand named ROYAL",
  "Create a modern futuristic N logo for NEXORA with metallic silver on dark navy",
  "luxury golden crown perfume logo",
  "modern eagle esports gaming logo",
];

const AI_LOGO_STYLES = [
  "Minimalist", "Luxury", "Modern", "3D", "Gaming", "Technology",
  "Corporate", "Abstract", "Mascot", "Vintage", "Lettermark", "Emblem",
  "Gradient", "Metallic", "Futuristic", "Elegant",
] as const;

type AnimFx = "none" | "golden-aura" | "neon-gaming" | "cyber-pulse" | "float-3d";

const ANIMATION_PRESETS: { id: AnimFx; label: string; desc: string }[] = [
  { id: "none", label: "Static", desc: "Clean studio view" },
  { id: "golden-aura", label: "Golden Aura", desc: "Royal lion flare & glow" },
  { id: "neon-gaming", label: "Neon Energy", desc: "Purple & blue flame aura" },
  { id: "cyber-pulse", label: "Cyber Pulse", desc: "Electric ring pulse" },
  { id: "float-3d", label: "3D Float", desc: "Smooth floating emblem" },
];

const FREE_DAILY_LIMIT = 3;
const VALID_PRO_KEYS = ["NEXVORA-PRO-2026", "NEXVORA1000", "KAUSTUBH-PRO"];

type SidebarTab = "library" | "ai" | "text" | "elements" | "animate" | "uploads" | "projects";
type LibraryView = "all" | "favorites" | "recent";

interface AiConcept {
  id: string;
  label: string;
  aiImageUrl: string;
  variantIdx: number;
  failed?: boolean;
}

interface SavedProject {
  id: string;
  templateId: string | null;
  templateFile: string | null;
  brandText: string;
  subText: string;
  bgColor: string;
  primaryColor: string;
  textColor: string;
  fontFamily: string;
  offsetX: number;
  offsetY: number;
  scale: number;
  rotation: number;
  animFx: AnimFx;
  savedAt: string;
}

function extractBrandFromPrompt(prompt: string, fallback: string): string {
  if (fallback.trim()) return fallback.trim().toUpperCase().slice(0, 22);
  const p = prompt.toLowerCase();
  if (p.includes("owl")) return "NIGHT OWL";
  if (p.includes("royal")) return "ROYAL";
  const stop = new Set([
    "a", "an", "the", "for", "with", "logo", "minimalist", "minimal", "named",
    "geometric", "modern", "luxury", "futuristic", "design", "create", "clothing",
    "make", "brand", "style", "golden", "gold", "vector", "icon",
  ]);
  const words = prompt
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !stop.has(w.toLowerCase()));
  return (words.slice(0, 2).join(" ") || "NEXVORA").toUpperCase().slice(0, 22);
}

export function NexvoraLogoStudioClient() {
  // Manifest & 1,000 Real SVG Templates
  const [manifest, setManifest] = useState<LogoLibraryManifest | null>(null);
  const [manifestLoading, setManifestLoading] = useState(true);
  const [activeTemplate, setActiveTemplate] = useState<ManifestTemplate | null>(null);
  const [rawTemplateSvg, setRawTemplateSvg] = useState<string>("");
  const [loadingSvg, setLoadingSvg] = useState(false);

  // Library UI State (20 Categories + Style Filter + Favorites + Recently Viewed)
  const [sidebarTab, setSidebarTab] = useState<SidebarTab>("library");
  const [showFullLibraryModal, setShowFullLibraryModal] = useState(false);
  const [libView, setLibView] = useState<LibraryView>("all");
  const [libSearch, setLibSearch] = useState("");
  const [libCategory, setLibCategory] = useState("all");
  const [libStyle, setLibStyle] = useState("All");
  const [libLimit, setLibLimit] = useState(24);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [recentIds, setRecentIds] = useState<string[]>([]);

  // Live SVG Editor State
  const [brandText, setBrandText] = useState("YOUR BRAND");
  const [subText, setSubText] = useState("");
  const [bgColor, setBgColor] = useState("");
  const [primaryColor, setPrimaryColor] = useState("");
  const [textColor, setTextColor] = useState("");
  const [fontFamily, setFontFamily] = useState("");
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [scale, setScale] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [animFx, setAnimFx] = useState<AnimFx>("none");
  const [extraShapes, setExtraShapes] = useState<string[]>([]);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [savedProjects, setSavedProjects] = useState<SavedProject[]>([]);
  const [showGrid, setShowGrid] = useState(true);
  const [showExportMenu, setShowExportMenu] = useState(false);

  // AI Logo Generator State (0%->100% Vortex + 4 Concepts)
  const [prompt, setPrompt] = useState("Create a luxury golden lion logo for a clothing brand named ROYAL");
  const [aiStyle, setAiStyle] = useState<string>("Luxury");
  const [aiConcepts, setAiConcepts] = useState<AiConcept[]>([]);
  const [activeConceptIdx, setActiveConceptIdx] = useState(0);
  const [editorMode, setEditorMode] = useState<"cinema" | "template" | "ai">("cinema");
  const [activeCinemaPreset, setActiveCinemaPreset] = useState<CinemaLogoPreset>(CINEMA_LOGO_PRESETS[0]);
  const [aiIconKind, setAiIconKind] = useState<IconKind>("lion");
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

  const vortexCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const showNotice = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(null), 3200);
  };

  // 1. Load manifest.json automatically + restore favorites/recent/pro state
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
      setFavoriteIds(JSON.parse(localStorage.getItem("nexvora_fav_logos") || "[]"));
      setRecentIds(JSON.parse(localStorage.getItem("nexvora_recent_logos") || "[]"));
      setSavedProjects(JSON.parse(localStorage.getItem("nexvora_studio_projects_v2") || "[]"));
    } catch {}

    fetch(`${LIBRARY_BASE_URL}/manifest.json`)
      .then((r) => r.json())
      .then((data: LogoLibraryManifest) => {
        setManifest(data);
        setManifestLoading(false);
        if (data.templates?.length > 0) {
          setActiveTemplate(data.templates[0]);
        }
      })
      .catch(() => setManifestLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Vortex Animation during AI Generation
  useEffect(() => {
    if (!isGenerating || !vortexCanvasRef.current) return;
    const canvas = vortexCanvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animId = 0;
    const w = (canvas.width = 500);
    const h = (canvas.height = 500);
    const particles = Array.from({ length: 120 }, (_, i) => ({
      angle: (i / 120) * Math.PI * 2 * 3,
      radius: 40 + Math.random() * 200,
      speed: 0.045 + Math.random() * 0.05,
      size: 1.3 + Math.random() * 2.2,
      color: i % 3 === 0 ? "#60A5FA" : i % 3 === 1 ? "#E5C16C" : "#A78BFA",
    }));
    const draw = () => {
      ctx.fillStyle = "rgba(11, 14, 23, 0.24)";
      ctx.fillRect(0, 0, w, h);
      for (const p of particles) {
        p.angle += p.speed;
        p.radius = p.radius > 26 ? p.radius - 1.5 : 210;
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

  // Unique styles from manifest.json
  const availableStyles = useMemo(() => {
    if (!manifest) return ["All"];
    return ["All", ...Array.from(new Set(manifest.templates.map((t) => t.style)))];
  }, [manifest]);

  // Filter 1,000 templates by view (All / Favorites / Recently Viewed), category, style, and search
  const filteredTemplates = useMemo(() => {
    if (!manifest) return [];
    const q = libSearch.trim().toLowerCase();
    let list = manifest.templates;

    if (libView === "favorites") {
      const favSet = new Set(favoriteIds);
      list = list.filter((t) => favSet.has(t.id));
    } else if (libView === "recent") {
      const byId = new Map(list.map((t) => [t.id, t]));
      list = recentIds.map((id) => byId.get(id)).filter(Boolean) as ManifestTemplate[];
    }

    return list.filter((t) => {
      if (libCategory !== "all" && t.category_slug !== libCategory) return false;
      if (libStyle !== "All" && t.style !== libStyle) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.style.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q)
      );
    });
  }, [manifest, libView, favoriteIds, recentIds, libCategory, libStyle, libSearch]);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavoriteIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev];
      localStorage.setItem("nexvora_fav_logos", JSON.stringify(next));
      return next;
    });
  };

  const isTemplateFree = (tpl: ManifestTemplate) => {
    // Allow template #001 of every category (20 free starter templates); rest unlocked with ₹1,000 / 2-Month Pro!
    return tpl.file.endsWith("-001.svg");
  };

  const loadTemplateIntoEditor = async (tpl: ManifestTemplate, notify = true) => {
    if (!isPro && !isTemplateFree(tpl)) {
      setShowUpgradeModal(true);
      return;
    }
    setLoadingSvg(true);
    setShowFullLibraryModal(false);
    setEditorMode("template");
    setActiveTemplate(tpl);

    // Track recently viewed
    setRecentIds((prev) => {
      const next = [tpl.id, ...prev.filter((x) => x !== tpl.id)].slice(0, 30);
      localStorage.setItem("nexvora_recent_logos", JSON.stringify(next));
      return next;
    });

    try {
      const res = await fetch(`${LIBRARY_BASE_URL}/${tpl.file}`);
      const svgText = await res.text();
      setRawTemplateSvg(svgText);
      setBgColor("");
      setPrimaryColor("");
      setTextColor("");
      setFontFamily("");
      setOffsetX(0);
      setOffsetY(0);
      setScale(1);
      setRotation(0);
      setExtraShapes([]);
      if (notify) showNotice(`Loaded ${tpl.id} (${tpl.category}) in Editor`);
    } catch {
      showNotice("Failed to load SVG template");
    } finally {
      setLoadingSvg(false);
    }
  };

  const resetEdits = () => {
    setBrandText("YOUR BRAND");
    setSubText("");
    setBgColor("");
    setPrimaryColor("");
    setTextColor("");
    setFontFamily("");
    setOffsetX(0);
    setOffsetY(0);
    setScale(1);
    setRotation(0);
    setExtraShapes([]);
    setAnimFx("none");
  };

  const addShapeOverlay = (kind: "star" | "ring" | "line") => {
    const idx = extraShapes.length;
    const x = -90 + (idx % 4) * 60;
    const y = -80 + Math.floor(idx / 4) * 32;
    const col = primaryColor || "#E5C16C";
    let shape = "";
    if (kind === "star") {
      shape = `<path d="M${x} ${y - 10} L${x + 3} ${y - 3} L${x + 10} ${y} L${x + 3} ${y + 3} L${x} ${y + 10} L${x - 3} ${y + 3} L${x - 10} ${y} L${x - 3} ${y - 3} Z" fill="${col}" opacity="0.9"/>`;
    } else if (kind === "ring") {
      shape = `<circle cx="${x}" cy="${y}" r="14" fill="none" stroke="${col}" stroke-width="1.8" opacity="0.8"/>`;
    } else {
      shape = `<line x1="${x - 24}" y1="${y}" x2="${x + 24}" y2="${y}" stroke="${col}" stroke-width="1.8" opacity="0.85"/>`;
    }
    setExtraShapes((prev) => [...prev, shape]);
  };

  // Compute live edited SVG (Clean preview — NO watermark during preview!)
  const editedTemplateSvg = useMemo(() => {
    if (!rawTemplateSvg) return "";
    return applyEditsToTemplateSvg(rawTemplateSvg, {
      brandText,
      subText,
      bgColor,
      primaryColor,
      textColor,
      fontFamily,
      offsetX,
      offsetY,
      scale,
      rotation,
      transparentBg: false,
      includeBackWatermark: false,
      extraElementsSvg: extraShapes.join(""),
    });
  }, [rawTemplateSvg, brandText, subText, bgColor, primaryColor, textColor, fontFamily, offsetX, offsetY, scale, rotation, extraShapes]);

  // AI Vector Fallback SVG
  const aiVectorSvg = useMemo(() => {
    return buildStudioLogoSvg({
      icon: aiIconKind,
      brand: brandText === "YOUR BRAND" ? extractBrandFromPrompt(prompt, "") : brandText,
      tagline: subText,
      theme: STUDIO_THEMES[0],
      variantIdx: activeConceptIdx,
      transparentBg: false,
      includeBackWatermark: false,
    });
  }, [aiIconKind, brandText, prompt, subText, activeConceptIdx]);

  // AI Generation Handler
  const handleGenerateAi = async () => {
    if (!prompt.trim()) return;
    if (!isPro && freeUsed >= FREE_DAILY_LIMIT) {
      setShowUpgradeModal(true);
      return;
    }
    setShowExportMenu(false);
    setEditorMode("ai");
    setIsGenerating(true);
    setProgress(0);

    const detected = detectIconKind(prompt);
    const inferred = extractBrandFromPrompt(prompt, "");

    let fetched: AiConcept[] = [];
    fetch("/api/logo/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, style: aiStyle, brand: inferred }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.concepts) fetched = d.concepts;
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
          setAiIconKind(detected);
          setBrandText(inferred);
          if (fetched.length > 0) {
            setAiConcepts(fetched);
            setActiveConceptIdx(0);
          }
          showNotice("4 AI Logo Concepts Generated Successfully");
          if (!isPro) {
            const updated = freeUsed + 1;
            setFreeUsed(updated);
            localStorage.setItem("nexvora_logo_used", String(updated));
          }
        }, 260);
      } else {
        setProgress(pct);
      }
    }, 100);
  };

  // Export PNG / Transparent PNG / JPG
  // Free Plan -> NEXVORA N Logo watermark placed BEHIND the logo ONLY on download!
  // Pro Plan -> 100% Zero Watermark, 2048px HD!
  const exportRaster = async (format: "png" | "png-transparent" | "jpg") => {
    setShowExportMenu(false);
    if (editorMode === "cinema") {
      const filename = await exportCinematicLogoRaster({
        preset: activeCinemaPreset,
        brandText,
        subText,
        format: format === "jpg" ? "jpg" : "png",
        isPro,
      });
      setDownloadToast(
        `${filename} (${isPro ? "2K Pro · Zero Watermark" : "Free · NEXVORA N Watermark Behind Logo"})`
      );
      setTimeout(() => setDownloadToast(null), 4500);
      return;
    }
    const transparent = format === "png-transparent";
    const includeBackWatermark = !isPro;

    const exportSvg =
      editorMode === "template" && rawTemplateSvg
        ? applyEditsToTemplateSvg(rawTemplateSvg, {
            brandText,
            subText,
            bgColor,
            primaryColor,
            textColor,
            fontFamily,
            offsetX,
            offsetY,
            scale,
            rotation,
            transparentBg: transparent,
            includeBackWatermark,
            extraElementsSvg: extraShapes.join(""),
          })
        : buildStudioLogoSvg({
            icon: aiIconKind,
            brand: brandText === "YOUR BRAND" ? extractBrandFromPrompt(prompt, "") : brandText,
            tagline: subText,
            theme: STUDIO_THEMES[0],
            variantIdx: activeConceptIdx,
            transparentBg: transparent,
            includeBackWatermark,
          });

    const w = isPro ? 2400 : 900;
    const h = editorMode === "template" ? Math.round((w * 400) / 600) : w;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    const url = URL.createObjectURL(new Blob([exportSvg], { type: "image/svg+xml;charset=utf-8" }));
    img.onload = () => {
      if (format === "jpg") {
        ctx.fillStyle = bgColor || activeTemplate?.preview_background || "#0B0E17";
        ctx.fillRect(0, 0, w, h);
      }
      ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      const ext = format === "jpg" ? "jpg" : "png";
      const slug = (brandText || "nexvora").toLowerCase().replace(/[^a-z0-9]+/g, "_");
      const filename = `${slug}_logo.${ext}`;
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
    const svg =
      editorMode === "template" && rawTemplateSvg
        ? applyEditsToTemplateSvg(rawTemplateSvg, {
            brandText,
            subText,
            bgColor,
            primaryColor,
            textColor,
            fontFamily,
            offsetX,
            offsetY,
            scale,
            rotation,
            transparentBg: false,
            includeBackWatermark: false,
            extraElementsSvg: extraShapes.join(""),
          })
        : aiVectorSvg;

    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
    const slug = (brandText || "nexvora").toLowerCase().replace(/[^a-z0-9]+/g, "_");
    const a = document.createElement("a");
    a.download = `${slug}_editable.svg`;
    a.href = url;
    a.click();
    URL.revokeObjectURL(url);
    setDownloadToast(`${slug}_editable.svg — Editable Vector SVG Exported`);
    setTimeout(() => setDownloadToast(null), 4000);
  };

  const handleSaveProject = () => {
    const item: SavedProject = {
      id: `proj-${Date.now()}`,
      templateId: activeTemplate?.id || null,
      templateFile: activeTemplate?.file || null,
      brandText,
      subText,
      bgColor,
      primaryColor,
      textColor,
      fontFamily,
      offsetX,
      offsetY,
      scale,
      rotation,
      animFx,
      savedAt: new Date().toLocaleDateString(),
    };
    const next = [item, ...savedProjects].slice(0, 25);
    setSavedProjects(next);
    localStorage.setItem("nexvora_studio_projects_v2", JSON.stringify(next));
    showNotice("Project Saved");
  };

  const handleUploadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setUploadedImage(reader.result);
        showNotice("Uploaded asset added to canvas");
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
      setLicenseMsg("Pro 2-Month Subscription Activated! All 1,000 SVG Templates & Zero Watermark unlocked.");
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
          website_type: "NEXVORA STUDIO Pro (₹1,000 / 2 Months — 1,000 SVG Library)",
          budget_range: "₹1,000 INR / 2 Months ($12 USD)",
          requirements: "2-Month Pro Subscription for NEXVORA STUDIO (1,000 Editable SVG Logo Templates + Unlimited AI + Zero Watermark).",
        }),
      });
    } catch {}
    setBuySubmitted(true);
  };

  const remainingFree = Math.max(0, FREE_DAILY_LIMIT - freeUsed);

  return (
    <div className="min-h-screen h-screen flex flex-col bg-[#0B0E17] text-white overflow-hidden select-none">
      {/* TOP BAR */}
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
              1,000 Editable SVG Logo Library
            </span>
          </span>
        </div>

        {/* Center Plan & Full Library Button */}
        <div className="hidden lg:flex items-center gap-2 text-[11px] font-mono">
          <button
            type="button"
            onClick={() => setShowFullLibraryModal(true)}
            className="px-3 py-1 rounded-full bg-[#7047EB]/20 hover:bg-[#7047EB]/35 border border-[#7047EB]/50 text-purple-200 flex items-center gap-1.5 transition"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            Browse All 1,000 Logos (20 Categories)
          </button>
          {isPro ? (
            <span className="px-3 py-1 rounded-full bg-amber-400/15 border border-amber-300/40 text-amber-300 flex items-center gap-1.5">
              <Crown className="w-3.5 h-3.5" /> PRO 2-MO ACTIVE
              {proExpiry && ` (${new Date(proExpiry).toLocaleDateString()})`}
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setShowUpgradeModal(true)}
              className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-amber-300 font-semibold transition"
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
            className="lg:hidden px-2.5 py-1.5 rounded-lg bg-[#7047EB]/25 border border-[#7047EB]/50 text-xs font-semibold text-purple-200"
          >
            1,000 Logos
          </button>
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
            onClick={resetEdits}
            title="Reset Edits"
            className="hidden sm:flex p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Export Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowExportMenu((s) => !s)}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-[#7047EB] to-[#377DFF] text-white text-xs font-semibold shadow-lg transition"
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
                  <div className="px-3 py-1.5 text-[10px] font-mono uppercase text-slate-400 border-b border-white/10 mb-1">
                    {isPro ? "Pro Export · Zero Watermark" : "Free · NEXVORA N Behind Logo"}
                  </div>
                  <button
                    type="button"
                    onClick={() => exportRaster("png")}
                    className="w-full px-3 py-2.5 rounded-lg hover:bg-white/10 flex items-center justify-between text-xs text-slate-200"
                  >
                    <span className="flex items-center gap-2"><FileImage className="w-4 h-4 text-emerald-400" />.PNG (High Quality)</span>
                    <span className="text-[10px] text-slate-400">{isPro ? "2K" : "Free"}</span>
                  </button>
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
                    <span className="flex items-center gap-2"><FileImage className="w-4 h-4 text-amber-300" />.JPG (Standard)</span>
                    <span className="text-[10px] text-slate-400">{isPro ? "2K" : "Free"}</span>
                  </button>
                  <div className="my-1 border-t border-white/10" />
                  <button
                    type="button"
                    onClick={exportVectorSvg}
                    className="w-full px-3 py-2.5 rounded-lg hover:bg-white/10 flex items-center justify-between text-xs text-slate-200"
                  >
                    <span className="flex items-center gap-2"><FileCode2 className="w-4 h-4 text-purple-400" />.SVG (Editable Vector)</span>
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

      {/* MAIN STUDIO WORKSPACE */}
      <div className="flex-1 flex min-h-0 relative">
        {/* LEFT ICON RAIL */}
        <aside className="w-16 shrink-0 border-r border-white/10 bg-[#0D111C] py-3 flex flex-col items-center gap-1.5 z-20">
          {[
            { id: "library" as SidebarTab, icon: LayoutGrid, label: "1K Logos" },
            { id: "text" as SidebarTab, icon: Type, label: "Edit Logo" },
            { id: "animate" as SidebarTab, icon: Film, label: "Animate" },
            { id: "ai" as SidebarTab, icon: Wand2, label: "AI Gen" },
            { id: "elements" as SidebarTab, icon: Shapes, label: "Shapes" },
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
                  active
                    ? "bg-[#7047EB]/25 text-white border border-[#7047EB]/60"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </aside>

        {/* LEFT DRAWER PANEL */}
        <aside className="hidden md:flex w-84 shrink-0 border-r border-white/10 bg-[#101522] flex-col min-h-0 z-20">
          {sidebarTab === "library" && (
            <div className="flex flex-col h-full min-h-0">
              <div className="p-3.5 border-b border-white/10 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <LayoutGrid className="w-3.5 h-3.5 text-[#60A5FA]" />
                    {manifest?.total_templates || 1000} SVG Templates
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowFullLibraryModal(true)}
                    className="text-[10px] font-mono text-[#60A5FA] hover:underline"
                  >
                    Expand Grid ↗
                  </button>
                </div>

                {/* All / Favorites / Recent Tabs */}
                <div className="grid grid-cols-3 gap-1 bg-white/5 p-1 rounded-xl text-[10px]">
                  <button
                    type="button"
                    onClick={() => setLibView("all")}
                    className={`py-1 rounded-lg font-medium ${libView === "all" ? "bg-[#7047EB] text-white" : "text-slate-300"}`}
                  >
                    All (1,000)
                  </button>
                  <button
                    type="button"
                    onClick={() => setLibView("favorites")}
                    className={`py-1 rounded-lg font-medium flex items-center justify-center gap-1 ${libView === "favorites" ? "bg-[#7047EB] text-white" : "text-slate-300"}`}
                  >
                    <Heart className="w-3 h-3" /> Fav ({favoriteIds.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setLibView("recent")}
                    className={`py-1 rounded-lg font-medium flex items-center justify-center gap-1 ${libView === "recent" ? "bg-[#7047EB] text-white" : "text-slate-300"}`}
                  >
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
                    placeholder="Search 1,000 logos (gaming, hotel, tech...)"
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#7047EB]"
                  />
                </div>

                {/* Category & Style Selectors */}
                <div className="grid grid-cols-2 gap-1.5">
                  <select
                    value={libCategory}
                    onChange={(e) => {
                      setLibCategory(e.target.value);
                      setLibLimit(24);
                    }}
                    className="px-2 py-1.5 rounded-lg bg-[#0B0E17] border border-white/15 text-[11px] text-white"
                  >
                    <option value="all">All 20 Categories</option>
                    {manifest?.categories.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name} ({c.count})
                      </option>
                    ))}
                  </select>
                  <select
                    value={libStyle}
                    onChange={(e) => {
                      setLibStyle(e.target.value);
                      setLibLimit(24);
                    }}
                    className="px-2 py-1.5 rounded-lg bg-[#0B0E17] border border-white/15 text-[11px] text-white"
                  >
                    {availableStyles.map((st) => (
                      <option key={st} value={st}>
                        Style: {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Scrollable SVG Preview Grid */}
              <div className="flex-1 overflow-y-auto p-3 space-y-3">
                {/* Flagship 3D Animated High-Graphic Collection */}
                <div className="space-y-2 pb-3 border-b border-white/10">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-amber-300 font-bold flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> 3D Animated High-Graphic Logos
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {CINEMA_LOGO_PRESETS.map((cp) => {
                      const locked = Boolean(cp.proOnly && !isPro);
                      return (
                        <button
                          key={cp.id}
                          type="button"
                          onClick={() => {
                            if (locked) {
                              setShowUpgradeModal(true);
                              return;
                            }
                            setActiveCinemaPreset(cp);
                            setBrandText(cp.defaultBrand);
                            setSubText(cp.defaultSub);
                            setEditorMode("cinema");
                            showNotice(`Loaded 3D Animated "${cp.name}"`);
                          }}
                          className={`group relative rounded-xl overflow-hidden border p-1.5 bg-[#05060A] text-left transition ${
                            editorMode === "cinema" && activeCinemaPreset.id === cp.id
                              ? "border-amber-400 ring-1 ring-amber-400/40"
                              : "border-white/10 hover:border-[#7047EB]"
                          }`}
                        >
                          <div className="aspect-[4/3] w-full flex items-center justify-center bg-[#05060A]">
                            <img src={cp.imageUrl} alt={cp.name} className="w-full h-full object-contain" />
                          </div>
                          {locked && (
                            <span className="absolute top-1 right-1 px-1.5 py-0.5 rounded-full bg-black/85 border border-amber-300/40 text-[8px] font-mono font-bold text-amber-300">
                              PRO
                            </span>
                          )}
                          <div className="mt-1 text-[10px] font-semibold text-white truncate">{cp.name}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {manifestLoading ? (
                  <div className="text-xs text-slate-400 text-center py-8">Loading 1,000 SVG templates...</div>
                ) : filteredTemplates.length === 0 ? (
                  <div className="text-xs text-slate-400 text-center py-8">No matching logos found.</div>
                ) : (
                  <>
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
                        const locked = !isPro && !isTemplateFree(tpl);
                        const isFav = favoriteIds.includes(tpl.id);
                        return (
                          <div
                            key={tpl.id}
                            className="group relative rounded-xl overflow-hidden border border-white/10 hover:border-[#7047EB] bg-[#0B0E17] transition flex flex-col"
                          >
                            <div className="relative aspect-[3/2] w-full bg-[#090B18] overflow-hidden">
                              <img
                                src={`${LIBRARY_BASE_URL}/${tpl.file}`}
                                alt={tpl.name}
                                loading="lazy"
                                className="w-full h-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={(e) => toggleFavorite(tpl.id, e)}
                                title="Favorite"
                                className="absolute top-1.5 left-1.5 p-1 rounded-full bg-black/70 hover:bg-black text-white"
                              >
                                <Heart className={`w-3 h-3 ${isFav ? "fill-rose-500 text-rose-500" : "text-slate-300"}`} />
                              </button>
                              {locked && (
                                <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-full bg-black/80 border border-amber-300/40 text-[8px] font-mono font-bold text-amber-300 flex items-center gap-0.5">
                                  <Crown className="w-2.5 h-2.5" /> PRO
                                </span>
                              )}
                            </div>
                            <div className="p-2 bg-[#0D111C] border-t border-white/10 space-y-1.5">
                              <div className="text-[10px] font-semibold text-white truncate">{tpl.id} · {tpl.style}</div>
                              <button
                                type="button"
                                onClick={() => loadTemplateIntoEditor(tpl)}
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
                      <button
                        type="button"
                        onClick={() => setLibLimit((n) => n + 24)}
                        className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200"
                      >
                        Load More ({filteredTemplates.length - libLimit} left)
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          )}

          {/* LIVE SVG EDITOR CONTROLS (Text, Colors, Position, Scale, Rotation) */}
          {sidebarTab === "text" && (
            <div className="p-4 space-y-4 overflow-y-auto">
              <div className="text-xs font-bold text-white">Edit Selected SVG Template</div>
              <div>
                <label className="text-[10px] font-mono uppercase text-slate-400">Replace &quot;YOUR BRAND&quot;</label>
                <input
                  type="text"
                  value={brandText}
                  onChange={(e) => setBrandText(e.target.value)}
                  placeholder="Enter your brand name..."
                  className="mt-1 w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[10px] font-mono uppercase text-slate-400">Subtitle / Tagline</label>
                <input
                  type="text"
                  value={subText}
                  onChange={(e) => setSubText(e.target.value)}
                  placeholder="Optional custom tagline..."
                  className="mt-1 w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[10px] font-mono uppercase text-slate-400">Font Family</label>
                <select
                  value={fontFamily}
                  onChange={(e) => setFontFamily(e.target.value)}
                  className="mt-1 w-full px-3 py-2 rounded-xl bg-[#0B0E17] border border-white/15 text-xs text-white"
                >
                  <option value="">Original Template Font</option>
                  <option value="Space Grotesk, sans-serif">Space Grotesk (Modern)</option>
                  <option value="Georgia, serif">Georgia (Luxury Serif)</option>
                  <option value="Inter, Arial, sans-serif">Inter (Clean Sans)</option>
                  <option value="monospace">Tech Monospace</option>
                </select>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10">
                <div>
                  <label className="text-[9px] font-mono uppercase text-slate-400 block mb-1">Background</label>
                  <input type="color" value={bgColor || "#090B18"} onChange={(e) => setBgColor(e.target.value)} className="w-full h-8 rounded cursor-pointer bg-transparent" />
                </div>
                <div>
                  <label className="text-[9px] font-mono uppercase text-slate-400 block mb-1">Artwork</label>
                  <input type="color" value={primaryColor || "#8B5CF6"} onChange={(e) => setPrimaryColor(e.target.value)} className="w-full h-8 rounded cursor-pointer bg-transparent" />
                </div>
                <div>
                  <label className="text-[9px] font-mono uppercase text-slate-400 block mb-1">Text</label>
                  <input type="color" value={textColor || "#F8FAFC"} onChange={(e) => setTextColor(e.target.value)} className="w-full h-8 rounded cursor-pointer bg-transparent" />
                </div>
              </div>
              <div className="space-y-2.5 pt-2 border-t border-white/10 text-[10px] font-mono text-slate-300">
                <div>
                  <div className="flex justify-between"><span>Position X</span><span>{offsetX}px</span></div>
                  <input type="range" min={-80} max={80} value={offsetX} onChange={(e) => setOffsetX(Number(e.target.value))} className="w-full accent-[#7047EB]" />
                </div>
                <div>
                  <div className="flex justify-between"><span>Position Y</span><span>{offsetY}px</span></div>
                  <input type="range" min={-60} max={60} value={offsetY} onChange={(e) => setOffsetY(Number(e.target.value))} className="w-full accent-[#7047EB]" />
                </div>
                <div>
                  <div className="flex justify-between"><span>Scale</span><span>{Math.round(scale * 100)}%</span></div>
                  <input type="range" min={0.5} max={1.5} step={0.05} value={scale} onChange={(e) => setScale(Number(e.target.value))} className="w-full accent-[#7047EB]" />
                </div>
                <div>
                  <div className="flex justify-between"><span>Rotation</span><span>{rotation}°</span></div>
                  <input type="range" min={-45} max={45} value={rotation} onChange={(e) => setRotation(Number(e.target.value))} className="w-full accent-[#7047EB]" />
                </div>
              </div>
              <button type="button" onClick={resetEdits} className="w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-slate-300">
                Reset All Edits
              </button>
            </div>
          )}

          {/* ANIMATED LOGO EFFECTS (Inspired by User's Royal Lion & NEXVORA Gaming Videos) */}
          {sidebarTab === "animate" && (
            <div className="p-4 space-y-3 overflow-y-auto">
              <div className="text-xs font-bold text-white">Animated Logo Motion FX</div>
              <p className="text-[11px] text-slate-400">
                Apply cinematic motion auras inspired by Royal Golden Flare &amp; NEXVORA Gaming Neon Energy to any of your 1,000 logos.
              </p>
              <div className="space-y-2">
                {ANIMATION_PRESETS.map((fx) => (
                  <button
                    key={fx.id}
                    type="button"
                    onClick={() => setAnimFx(fx.id)}
                    className={`w-full p-3 rounded-xl border text-left transition ${
                      animFx === fx.id
                        ? "bg-[#7047EB]/25 border-[#7047EB] text-white"
                        : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    <div className="text-xs font-bold">{fx.label}</div>
                    <div className="text-[10px] text-slate-400">{fx.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* AI LOGO STYLES */}
          {sidebarTab === "ai" && (
            <div className="p-4 space-y-3 overflow-y-auto">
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
              <div className="text-[10px] font-mono text-slate-400 pt-2 border-t border-white/10">
                Free AI Credits: {isPro ? "Unlimited" : `${remainingFree}/${FREE_DAILY_LIMIT} today`}
              </div>
            </div>
          )}

          {/* VECTOR SHAPES */}
          {sidebarTab === "elements" && (
            <div className="p-4 space-y-3">
              <div className="text-xs font-bold text-white">Add Vector Shapes to SVG</div>
              <div className="grid grid-cols-3 gap-2">
                {(["star", "ring", "line"] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => addShapeOverlay(k)}
                    className="py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs capitalize flex items-center justify-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5 text-[#60A5FA]" /> {k}
                  </button>
                ))}
              </div>
              {extraShapes.length > 0 && (
                <button
                  type="button"
                  onClick={() => setExtraShapes([])}
                  className="w-full py-2 rounded-xl bg-rose-500/15 text-rose-300 text-xs"
                >
                  Clear Added Shapes ({extraShapes.length})
                </button>
              )}
            </div>
          )}

          {/* UPLOADS */}
          {sidebarTab === "uploads" && (
            <div className="p-4 space-y-4">
              <div className="text-xs font-bold text-white">Upload Custom Asset</div>
              <label className="block w-full py-8 px-4 rounded-2xl border-2 border-dashed border-white/20 hover:border-[#7047EB] text-center cursor-pointer transition">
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

          {/* SAVED PROJECTS */}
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
                        setBrandText(p.brandText);
                        setSubText(p.subText);
                        setBgColor(p.bgColor);
                        setPrimaryColor(p.primaryColor);
                        setTextColor(p.textColor);
                        setFontFamily(p.fontFamily);
                        setOffsetX(p.offsetX);
                        setOffsetY(p.offsetY);
                        setScale(p.scale);
                        setRotation(p.rotation);
                        setAnimFx(p.animFx);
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
                        localStorage.setItem("nexvora_studio_projects_v2", JSON.stringify(next));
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

        {/* CENTER INTERACTIVE CANVAS + ANIMATION FX + PROMPT BAR */}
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
          {/* Top Ruler & Quick Brand Name Bar */}
          <div className="w-full h-9 border-b border-white/10 bg-[#0D111C]/90 px-4 flex items-center justify-between gap-3 text-[11px] shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-mono text-[10px] text-slate-400 shrink-0">
                {editorMode === "cinema"
                  ? `3D Animated · ${activeCinemaPreset.name}`
                  : editorMode === "template" && activeTemplate
                  ? `${activeTemplate.id} · ${activeTemplate.category}`
                  : "AI Logo Mode"}
              </span>
              <input
                type="text"
                value={brandText}
                onChange={(e) => setBrandText(e.target.value)}
                placeholder="Type your brand name..."
                className="bg-white/5 border border-white/15 rounded-lg px-2.5 py-1 text-xs text-white w-40 sm:w-52 focus:outline-none focus:border-[#7047EB]"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowGrid((g) => !g)}
              className="text-slate-400 hover:text-white flex items-center gap-1 text-[10px] font-mono"
            >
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
                className="absolute top-12 left-1/2 -translate-x-1/2 z-30 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-400/45 text-emerald-300 text-xs font-semibold backdrop-blur-md shadow-xl"
              >
                <CheckCircle2 className="w-4 h-4" />
                {successToast}
              </motion.div>
            )}
          </AnimatePresence>

          {/* CENTER STAGE */}
          <div className="flex-1 w-full flex flex-col items-center justify-center p-4 sm:p-6 relative min-h-0 gap-3">
            {isGenerating ? (
              <div className="relative w-full max-w-[380px] aspect-square flex items-center justify-center">
                <canvas ref={vortexCanvasRef} className="w-full h-full rounded-3xl" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-28 h-28 rounded-full bg-[#0B0E17]/85 border-2 border-[#60A5FA] shadow-[0_0_50px_rgba(96,165,250,0.65)] flex flex-col items-center justify-center">
                    <span className="font-display text-2xl font-bold">{progress}%</span>
                    <span className="text-[9px] font-mono uppercase text-[#60A5FA]">AI Logo</span>
                  </div>
                </div>
              </div>
            ) : (
              <motion.div
                animate={
                  animFx === "float-3d"
                    ? { y: [0, -10, 0], rotateY: [-4, 4, -4] }
                    : animFx === "cyber-pulse"
                    ? { scale: [1, 1.025, 1] }
                    : { y: 0, scale: 1 }
                }
                transition={{ repeat: animFx !== "none" ? Infinity : 0, duration: 3.4, ease: "easeInOut" }}
                className={`relative w-full ${
                  editorMode === "cinema"
                    ? "max-w-[540px] aspect-[4/3]"
                    : editorMode === "template"
                    ? "max-w-[540px] aspect-[3/2]"
                    : "max-w-[380px] aspect-square"
                } rounded-2xl overflow-hidden border border-white/15 shadow-[0_30px_90px_-15px_rgba(0,0,0,0.85)] bg-[#090B18]`}
              >
                {/* Animated Logo Motion Overlay (Golden Aura / Neon Gaming Energy) */}
                {animFx === "golden-aura" && (
                  <motion.div
                    animate={{ opacity: [0.35, 0.75, 0.35], scale: [0.95, 1.08, 0.95] }}
                    transition={{ repeat: Infinity, duration: 2.6, ease: "easeInOut" }}
                    className="pointer-events-none absolute inset-0 z-10"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 45%, rgba(229,193,108,0.38) 0%, rgba(234,179,8,0.12) 45%, transparent 72%)",
                    }}
                  />
                )}
                {animFx === "neon-gaming" && (
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ repeat: Infinity, duration: 7, ease: "linear" }}
                    className="pointer-events-none absolute -inset-24 z-10 opacity-45 blur-2xl"
                    style={{
                      background:
                        "conic-gradient(from 0deg, #9333EA, #2563EB, #EC4899, #38BDF8, #9333EA)",
                    }}
                  />
                )}

                {editorMode === "cinema" ? (
                  <CinematicLogoCanvas
                    preset={activeCinemaPreset}
                    brandText={brandText}
                    subText={subText}
                    scale={scale}
                    offsetX={offsetX}
                    offsetY={offsetY}
                    isPro={isPro}
                  />
                ) : loadingSvg ? (
                  <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">
                    Loading Editable SVG...
                  </div>
                ) : editorMode === "template" && editedTemplateSvg ? (
                  <div className="relative z-20 w-full h-full" dangerouslySetInnerHTML={{ __html: editedTemplateSvg }} />
                ) : aiConcepts[activeConceptIdx] && !aiConcepts[activeConceptIdx].failed ? (
                  <img
                    src={aiConcepts[activeConceptIdx].aiImageUrl}
                    alt="AI Logo Concept"
                    onError={() =>
                      setAiConcepts((prev) =>
                        prev.map((c, idx) => (idx === activeConceptIdx ? { ...c, failed: true } : c))
                      )
                    }
                    className="relative z-20 w-full h-full object-cover"
                  />
                ) : (
                  <div className="relative z-20 w-full h-full" dangerouslySetInnerHTML={{ __html: aiVectorSvg }} />
                )}

                {uploadedImage && (
                  <img
                    src={uploadedImage}
                    alt="Uploaded"
                    className="absolute top-3 right-3 z-30 w-14 h-14 object-contain rounded-lg shadow-lg pointer-events-none"
                  />
                )}

                {!isPro && (
                  <div className="absolute bottom-2 right-2 z-30 px-2.5 py-1 rounded-full bg-black/75 border border-white/10 text-[9px] font-mono text-slate-300">
                    Free Download adds NEXVORA N behind logo
                  </div>
                )}
              </motion.div>
            )}

            {/* 4 AI Concepts Selector */}
            {editorMode === "ai" && aiConcepts.length > 0 && !isGenerating && (
              <div className="flex items-center gap-2">
                {aiConcepts.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setActiveConceptIdx(idx)}
                    className={`px-3 py-1 rounded-lg text-[10px] font-mono border ${
                      activeConceptIdx === idx ? "bg-[#7047EB] border-[#A78BFA] text-white" : "bg-white/5 border-white/10 text-slate-300"
                    }`}
                  >
                    Concept 0{idx + 1}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* BOTTOM FLOATING AI PROMPT BAR */}
          <div className="w-full max-w-2xl px-4 pb-4 shrink-0 z-20">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleGenerateAi();
              }}
              className="rounded-2xl bg-[#131826]/95 border border-white/15 p-2 shadow-2xl backdrop-blur-md"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe your dream logo with AI..."
                  className="flex-1 bg-transparent px-3 py-1.5 text-sm text-white placeholder:text-slate-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#7047EB] to-[#377DFF] text-white text-xs font-semibold flex items-center gap-1.5 shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {isGenerating ? `${progress}%` : "AI Generate"}
                </button>
              </div>
              <div className="mt-1.5 pt-1.5 border-t border-white/10 flex items-center justify-between gap-2 overflow-x-auto">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPrompt(QUICK_PROMPTS[Math.floor(Math.random() * QUICK_PROMPTS.length)])}
                    className="shrink-0 px-2 py-0.5 rounded-md bg-[#7047EB]/25 text-[10px] text-purple-200 font-semibold"
                  >
                    🎲 Random
                  </button>
                  {QUICK_PROMPTS.slice(0, 2).map((qp) => (
                    <button
                      key={qp}
                      type="button"
                      onClick={() => setPrompt(qp)}
                      className="shrink-0 px-2 py-0.5 rounded-md bg-white/5 hover:bg-white/10 text-[10px] text-slate-300"
                    >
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

      {/* FULL-SCREEN 1,000 SVG LOGO LIBRARY MODAL (All 20 Categories + Style Filter + Favorites + Recent) */}
      <AnimatePresence>
        {showFullLibraryModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-md flex flex-col p-4 sm:p-6"
          >
            <div className="max-w-7xl w-full mx-auto flex-1 flex flex-col bg-[#101522] border border-white/15 rounded-3xl overflow-hidden shadow-2xl">
              <div className="p-4 sm:p-5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                    NEXVORA 1,000 Editable SVG Logo Library
                  </h2>
                  <p className="text-xs text-slate-400">
                    20 Categories · Click &quot;Use This Template&quot; to customize brand text, colors, shapes &amp; animations
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowFullLibraryModal(false)}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 border-b border-white/10 flex flex-wrap items-center gap-2.5 bg-[#0D111C]">
                <input
                  type="text"
                  value={libSearch}
                  onChange={(e) => {
                    setLibSearch(e.target.value);
                    setLibLimit(36);
                  }}
                  placeholder="Search across all 1,000 SVG logos..."
                  className="flex-1 min-w-[200px] px-3.5 py-2 rounded-xl bg-white/5 border border-white/15 text-xs text-white"
                />
                <select
                  value={libCategory}
                  onChange={(e) => {
                    setLibCategory(e.target.value);
                    setLibLimit(36);
                  }}
                  className="px-3 py-2 rounded-xl bg-[#0B0E17] border border-white/15 text-xs text-white"
                >
                  <option value="all">All 20 Categories (1,000)</option>
                  {manifest?.categories.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.name} ({c.count})</option>
                  ))}
                </select>
                <select
                  value={libStyle}
                  onChange={(e) => {
                    setLibStyle(e.target.value);
                    setLibLimit(36);
                  }}
                  className="px-3 py-2 rounded-xl bg-[#0B0E17] border border-white/15 text-xs text-white"
                >
                  {availableStyles.map((st) => (
                    <option key={st} value={st}>Style: {st}</option>
                  ))}
                </select>
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-5">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
                  {filteredTemplates.slice(0, libLimit).map((tpl) => {
                    const locked = !isPro && !isTemplateFree(tpl);
                    const isFav = favoriteIds.includes(tpl.id);
                    return (
                      <div key={tpl.id} className="rounded-xl overflow-hidden border border-white/10 hover:border-[#7047EB] bg-[#0B0E17] flex flex-col">
                        <div className="relative aspect-[3/2] bg-[#090B18]">
                          <img src={`${LIBRARY_BASE_URL}/${tpl.file}`} alt={tpl.name} loading="lazy" className="w-full h-full object-cover" />
                          <button type="button" onClick={(e) => toggleFavorite(tpl.id, e)} className="absolute top-1.5 left-1.5 p-1 rounded-full bg-black/70">
                            <Heart className={`w-3 h-3 ${isFav ? "fill-rose-500 text-rose-500" : "text-slate-300"}`} />
                          </button>
                          {locked && (
                            <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-full bg-black/80 border border-amber-300/40 text-[8px] font-mono font-bold text-amber-300">PRO</span>
                          )}
                        </div>
                        <div className="p-2.5 bg-[#0D111C] border-t border-white/10 space-y-1.5">
                          <div className="text-[11px] font-semibold text-white truncate">{tpl.name}</div>
                          <div className="text-[9px] text-slate-400">{tpl.category} · {tpl.style}</div>
                          <button
                            type="button"
                            onClick={() => loadTemplateIntoEditor(tpl)}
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
                    <button
                      type="button"
                      onClick={() => setLibLimit((n) => n + 40)}
                      className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold"
                    >
                      Load More Templates ({filteredTemplates.length - libLimit} remaining)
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
                    <Crown className="w-3.5 h-3.5" /> NEXVORA STUDIO PRO
                  </span>
                  <h2 className="font-serif text-3xl mt-1">Unlock All 1,000 SVG Logos</h2>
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
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> All 1,000 Editable SVG Logos</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Zero Watermark Downloads</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Unlimited AI Generations</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> 2K PNG &amp; Vector SVG Export</li>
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
                  <button type="submit" className="w-full py-3.5 rounded-full bg-white text-[#0B0E17] font-bold text-sm hover:bg-amber-300 transition">
                    Subscribe Pro — ₹1,000 / 2 Months ($12)
                  </button>
                </form>
              )}

              <form onSubmit={handleActivateLicense} className="pt-4 border-t border-white/10 space-y-2.5">
                <div className="text-xs font-mono uppercase text-slate-400 flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-[#60A5FA]" />
                  Already Subscribed? Enter Pro Key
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
