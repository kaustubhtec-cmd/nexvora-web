"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Download,
  Crown,
  Check,
  ArrowLeft,
  ShieldCheck,
  X,
  KeyRound,
  Type,
  ChevronDown,
  FileImage,
  CheckCircle2,
  LayoutGrid,
  Search,
  Heart,
  Clock,
  Film,
} from "lucide-react";
import {
  ANIMATED_VIDEO_LOGOS,
  COLLAGE_SHOWCASE_SHEETS,
  getCollage1000Tiles,
  renderCollageTileToCanvas,
  type CollageLogoTile,
} from "@/lib/collageLibrary";

const TEXT_PALETTES: {
  id: string;
  name: string;
  stops: [string, string, string];
  accent: string;
}[] = [
  { id: "gold", name: "Royal Gold", stops: ["#FFF7C2", "#F5C85B", "#9A620E"], accent: "#FACC15" },
  { id: "chrome", name: "Chrome White", stops: ["#FFFFFF", "#E2E8F0", "#94A3B8"], accent: "#38BDF8" },
  { id: "neon", name: "Neon Purple", stops: ["#FAE8FF", "#C084FC", "#7C3AED"], accent: "#A855F7" },
  { id: "fire", name: "Molten Fire", stops: ["#FEF08A", "#FB923C", "#E11D48"], accent: "#FB7185" },
  { id: "blue", name: "Electric Blue", stops: ["#E0F2FE", "#60A5FA", "#2563EB"], accent: "#60A5FA" },
];

const VALID_PRO_KEYS = ["NEXVORA-PRO-2026", "NEXVORA1000", "KAUSTUBH-PRO"];

export function NexvoraLogoStudioClient() {
  const all1000 = useMemo(() => getCollage1000Tiles(), []);
  const [activeTile, setActiveTile] = useState<CollageLogoTile>(all1000[0]); // Full HD Royal Lion default
  const [activeVideoUrl, setActiveVideoUrl] = useState<string>("");

  // Live Editable Company Name & Tagline
  const [brandText, setBrandText] = useState("ROYAL");
  const [subText, setSubText] = useState("LUXURY EDITION");
  const [textPalIdx, setTextPalIdx] = useState(0);
  const [previewDataUrl, setPreviewDataUrl] = useState("");

  // Library Filters & Modal
  const [viewMode, setViewMode] = useState<"library" | "editor">("library");
  const [libTab, setLibTab] = useState<"all" | "favorites" | "recent">("all");
  const [libSearch, setLibSearch] = useState("");
  const [libCategory, setLibCategory] = useState("All");
  const [libEdition, setLibEdition] = useState("All");
  const [libLimit, setLibLimit] = useState(40);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [showExportMenu, setShowExportMenu] = useState(false);

  // Toast & Pro 2-Month Subscription (₹1,000 / 2 Months · $12 USD)
  const [toast, setToast] = useState<string | null>(null);
  const [isPro, setIsPro] = useState(false);
  const [proExpiry, setProExpiry] = useState<string | null>(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [licenseInput, setLicenseInput] = useState("");
  const [licenseMsg, setLicenseMsg] = useState<string | null>(null);
  const [buyName, setBuyName] = useState("");
  const [buyEmail, setBuyEmail] = useState("");
  const [buySubmitted, setBuySubmitted] = useState(false);

  const textPal = TEXT_PALETTES[textPalIdx] || TEXT_PALETTES[0];

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  useEffect(() => {
    const proSaved = localStorage.getItem("nexvora_logo_pro") === "true";
    const exp = localStorage.getItem("nexvora_logo_pro_exp");
    if (proSaved && (!exp || new Date(exp).getTime() > Date.now())) {
      setIsPro(true);
      setProExpiry(exp);
    }
    try {
      setFavoriteIds(JSON.parse(localStorage.getItem("nexvora_collage_favs") || "[]"));
      setRecentIds(JSON.parse(localStorage.getItem("nexvora_collage_recent") || "[]"));
    } catch {}
  }, []);

  // Re-render live 1024×1024 preview whenever tile or company text changes
  useEffect(() => {
    if (activeVideoUrl) return;
    let alive = true;
    renderCollageTileToCanvas({
      tile: activeTile,
      brandText,
      subText,
      textColorStops: textPal.stops,
      accentColor: textPal.accent,
      includeBackWatermark: false, // Clean preview!
      size: 1024,
    }).then((url) => {
      if (alive && url) setPreviewDataUrl(url);
    });
    return () => {
      alive = false;
    };
  }, [activeTile, brandText, subText, textPal, activeVideoUrl]);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(all1000.map((t) => t.category)))],
    [all1000]
  );
  const editions = useMemo(
    () => ["All", ...Array.from(new Set(all1000.map((t) => t.editionLabel)))],
    [all1000]
  );

  const filtered = useMemo(() => {
    const q = libSearch.trim().toLowerCase();
    let list = all1000;
    if (libTab === "favorites") {
      const set = new Set(favoriteIds);
      list = list.filter((t) => set.has(t.id));
    } else if (libTab === "recent") {
      const map = new Map(list.map((t) => [t.id, t]));
      list = recentIds.map((id) => map.get(id)).filter(Boolean) as CollageLogoTile[];
    }
    return list.filter((t) => {
      if (libCategory !== "All" && t.category !== libCategory) return false;
      if (libEdition !== "All" && t.editionLabel !== libEdition) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.defaultBrand.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q)
      );
    });
  }, [all1000, libTab, favoriteIds, recentIds, libCategory, libEdition, libSearch]);

  const toggleFav = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavoriteIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev];
      localStorage.setItem("nexvora_collage_favs", JSON.stringify(next));
      return next;
    });
  };

  const openTileInEditor = (tile: CollageLogoTile) => {
    if (tile.proOnly && !isPro) {
      setShowUpgradeModal(true);
      return;
    }
    setActiveVideoUrl("");
    setActiveTile(tile);
    setBrandText(tile.defaultBrand);
    setSubText(tile.defaultTag);
    setViewMode("editor");
    setRecentIds((prev) => {
      const next = [tile.id, ...prev.filter((x) => x !== tile.id)].slice(0, 30);
      localStorage.setItem("nexvora_collage_recent", JSON.stringify(next));
      return next;
    });
    notify(`Loaded ${tile.id} · ${tile.defaultBrand}`);
  };

  const handleDownload = async (ext: "png" | "jpg") => {
    setShowExportMenu(false);
    const dataUrl = await renderCollageTileToCanvas({
      tile: activeTile,
      brandText,
      subText,
      textColorStops: textPal.stops,
      accentColor: textPal.accent,
      includeBackWatermark: !isPro, // NEXVORA N Logo behind logo ONLY on Free downloads!
      size: isPro ? 2048 : 1024,
    });
    if (!dataUrl) return;
    const slug = (brandText || "nexvora").toLowerCase().replace(/[^a-z0-9]+/g, "_");
    const a = document.createElement("a");
    a.download = `${slug}_logo.${ext}`;
    a.href = dataUrl;
    a.click();
    notify(
      `Downloaded ${slug}_logo.${ext} (${isPro ? "2K Pro · Zero Watermark" : "Free · NEXVORA N Watermark Behind Logo"})`
    );
  };

  const handleActivateLicense = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = licenseInput.trim().toUpperCase();
    if (VALID_PRO_KEYS.includes(clean)) {
      const exp = new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString();
      localStorage.setItem("nexvora_logo_pro", "true");
      localStorage.setItem("nexvora_logo_pro_exp", exp);
      setIsPro(true);
      setProExpiry(exp);
      setLicenseMsg("Pro 2-Month Subscription Activated! All 1,000 Collage Logos unlocked.");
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
    if (!buyName.trim() || !buyEmail.trim()) return;
    try {
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: buyName.trim(),
          email: buyEmail.trim(),
          business_name: brandText,
          website_type: "NEXVORA STUDIO Pro (₹1,000 / 2 Months — 1,000 Collage & Video Logos)",
          budget_range: "₹1,000 INR / 2 Months ($12 USD)",
          requirements: "2-Month Pro Subscription for NEXVORA 1,000 High-Graphic Collage & Animated Video Logo Library.",
        }),
      });
    } catch {}
    setBuySubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#060810] text-white flex flex-col">
      {/* TOP HEADER */}
      <header className="sticky top-0 z-40 h-15 border-b border-white/10 bg-[#0B0E18]/95 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Link href="/" className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300" title="Back to NEXVORA Web">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#F59E0B] via-[#7047EB] to-[#377DFF] flex items-center justify-center font-display font-bold text-sm">
            N
          </div>
          <span className="font-display font-bold text-sm sm:text-base tracking-tight truncate">
            NEXVORA <span className="text-amber-300">LOGO LIBRARY</span>
          </span>
        </div>

        {/* View Switcher: 1,000 Library vs Live Editor */}
        <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-xl border border-white/10">
          <button
            type="button"
            onClick={() => setViewMode("library")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
              viewMode === "library" ? "bg-[#7047EB] text-white" : "text-slate-300 hover:text-white"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" /> 1,000 Library
          </button>
          <button
            type="button"
            onClick={() => setViewMode("editor")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
              viewMode === "editor" ? "bg-[#7047EB] text-white" : "text-slate-300 hover:text-white"
            }`}
          >
            <Type className="w-3.5 h-3.5" /> Live Editor
          </button>
        </div>

        {/* Right: Pro Plan & Export */}
        <div className="flex items-center gap-2 relative">
          {isPro ? (
            <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs font-mono">
              <Crown className="w-3.5 h-3.5" /> PRO 2-MO ({proExpiry ? new Date(proExpiry).toLocaleDateString() : "Active"})
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setShowUpgradeModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400/15 border border-amber-300/40 text-amber-300 text-xs font-semibold hover:bg-amber-400/25"
            >
              <Crown className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Unlock All 1,000 · ₹1,000 / 2 Mo</span>
              <span className="sm:hidden">Pro ₹1k</span>
            </button>
          )}

          {viewMode === "editor" && !activeVideoUrl && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowExportMenu((s) => !s)}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-[#7047EB] to-[#377DFF] text-white text-xs font-semibold"
              >
                <Download className="w-3.5 h-3.5" /> Download <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {showExportMenu && (
                <div className="absolute right-0 mt-2 w-60 rounded-xl bg-[#131826] border border-white/15 shadow-2xl p-1.5 z-50">
                  <div className="px-3 py-1.5 text-[10px] font-mono uppercase text-slate-400 border-b border-white/10 mb-1">
                    {isPro ? "Pro · 2K Zero Watermark" : "Free · NEXVORA N Behind Logo"}
                  </div>
                  <button type="button" onClick={() => handleDownload("png")} className="w-full px-3 py-2 rounded-lg hover:bg-white/10 flex items-center justify-between text-xs text-slate-200">
                    <span className="flex items-center gap-2"><FileImage className="w-4 h-4 text-emerald-400" /> Download PNG</span>
                    <span className="text-[10px] text-slate-400">{isPro ? "2K" : "Free"}</span>
                  </button>
                  <button type="button" onClick={() => handleDownload("jpg")} className="w-full px-3 py-2 rounded-lg hover:bg-white/10 flex items-center justify-between text-xs text-slate-200">
                    <span className="flex items-center gap-2"><FileImage className="w-4 h-4 text-amber-300" /> Download JPG</span>
                    <span className="text-[10px] text-slate-400">{isPro ? "2K" : "Free"}</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* TOAST */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-400/45 text-emerald-200 text-xs font-semibold backdrop-blur-md shadow-xl"
          >
            <CheckCircle2 className="w-4 h-4" /> {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* VIEW 1: 1,000 REAL COLLAGE & ANIMATED VIDEO/GIF LOGO LIBRARY */}
      {viewMode === "library" && (
        <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
          {/* Animated Video / GIF Logos Section */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-300 font-bold">
              <Film className="w-4 h-4" /> Animated Video / GIF Logos
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {ANIMATED_VIDEO_LOGOS.map((v) => (
                <div key={v.id} className="rounded-2xl overflow-hidden border border-white/15 bg-[#0D111E] flex flex-col">
                  <video src={v.videoUrl} autoPlay loop muted playsInline className="w-full aspect-video object-cover bg-black" />
                  <div className="p-4 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-display font-bold text-sm text-white">{v.name}</div>
                      <div className="text-xs text-slate-400">{v.category}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveVideoUrl(v.videoUrl);
                          setBrandText(v.defaultBrand);
                          setSubText(v.defaultTag);
                          setViewMode("editor");
                        }}
                        className="px-3.5 py-2 rounded-lg bg-gradient-to-r from-[#7047EB] to-[#377DFF] text-xs font-semibold"
                      >
                        Add Brand Name ↗
                      </button>
                      <a
                        href={v.videoUrl}
                        download={`${v.id.toLowerCase()}.mp4`}
                        className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold"
                      >
                        MP4
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 4 Master Collage Collection Banners */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-purple-300 font-bold">
              <Sparkles className="w-4 h-4" /> Master Collage Collections
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {COLLAGE_SHOWCASE_SHEETS.map((sh) => (
                <button
                  key={sh.id}
                  type="button"
                  onClick={() => {
                    setLibCategory(sh.category);
                    setLibLimit(40);
                  }}
                  className="rounded-xl overflow-hidden border border-white/10 hover:border-amber-400 bg-[#0D111E] text-left transition"
                >
                  <img src={sh.image} alt={sh.title} loading="lazy" className="w-full aspect-video object-cover" />
                  <div className="p-2.5 text-xs font-semibold text-white truncate">{sh.title}</div>
                </button>
              ))}
            </div>
          </section>

          {/* Search, Category, Color Edition & Fav/Recent Bar */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={libSearch}
                  onChange={(e) => {
                    setLibSearch(e.target.value);
                    setLibLimit(40);
                  }}
                  placeholder="Search 1,000 logos (shadow, royal, dragon, wolf, builders, cafe, perfume...)"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-xs text-white focus:outline-none focus:border-[#7047EB]"
                />
              </div>

              <select
                value={libCategory}
                onChange={(e) => {
                  setLibCategory(e.target.value);
                  setLibLimit(40);
                }}
                className="px-3.5 py-2.5 rounded-xl bg-[#0D111E] border border-white/15 text-xs text-white"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c === "All" ? "All Categories (1,000)" : c}</option>
                ))}
              </select>

              <select
                value={libEdition}
                onChange={(e) => {
                  setLibEdition(e.target.value);
                  setLibLimit(40);
                }}
                className="px-3.5 py-2.5 rounded-xl bg-[#0D111E] border border-white/15 text-xs text-white"
              >
                {editions.map((ed) => (
                  <option key={ed} value={ed}>{ed === "All" ? "All Color Editions" : ed}</option>
                ))}
              </select>

              <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 text-xs">
                <button type="button" onClick={() => setLibTab("all")} className={`px-2.5 py-1.5 rounded-lg ${libTab === "all" ? "bg-[#7047EB]" : "text-slate-300"}`}>All</button>
                <button type="button" onClick={() => setLibTab("favorites")} className={`px-2.5 py-1.5 rounded-lg flex items-center gap-1 ${libTab === "favorites" ? "bg-[#7047EB]" : "text-slate-300"}`}>
                  <Heart className="w-3 h-3" /> {favoriteIds.length}
                </button>
                <button type="button" onClick={() => setLibTab("recent")} className={`px-2.5 py-1.5 rounded-lg flex items-center gap-1 ${libTab === "recent" ? "bg-[#7047EB]" : "text-slate-300"}`}>
                  <Clock className="w-3 h-3" /> Recent
                </button>
              </div>
            </div>

            <div className="text-xs font-mono text-slate-400">
              Showing {Math.min(libLimit, filtered.length)} of {filtered.length} high-graphic collage logos
            </div>

            {/* 1,000 Real Sliced Collage Logo Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filtered.slice(0, libLimit).map((tile) => {
                const locked = tile.proOnly && !isPro;
                const isFav = favoriteIds.includes(tile.id);
                const bgSizeX = `${(1 / tile.wPct) * 100}%`;
                const bgSizeY = `${(1 / tile.hPct) * 100}%`;
                const posX = tile.wPct === 1 ? "0%" : `${(tile.xPct / (1 - tile.wPct)) * 100}%`;
                const posY = tile.hPct === 1 ? "0%" : `${(tile.yPct / (1 - tile.hPct)) * 100}%`;

                return (
                  <article
                    key={tile.id}
                    className="group rounded-2xl overflow-hidden border border-white/10 hover:border-amber-400 bg-[#0D111E] flex flex-col transition"
                  >
                    <div className="relative aspect-[1/1.06] w-full bg-[#05060A] overflow-hidden">
                      <div
                        className="w-full h-full bg-no-repeat"
                        style={{
                          backgroundImage: `url(${tile.sheet})`,
                          backgroundSize: `${bgSizeX} ${bgSizeY}`,
                          backgroundPosition: `${posX} ${posY}`,
                          filter: tile.cssFilter || "none",
                        }}
                      />
                      <button
                        type="button"
                        onClick={(e) => toggleFav(tile.id, e)}
                        className="absolute top-2 left-2 p-1.5 rounded-full bg-black/75"
                      >
                        <Heart className={`w-3.5 h-3.5 ${isFav ? "fill-rose-500 text-rose-500" : "text-slate-300"}`} />
                      </button>
                      {locked && (
                        <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-black/85 border border-amber-300/40 text-[9px] font-mono font-bold text-amber-300 flex items-center gap-0.5">
                          <Crown className="w-2.5 h-2.5" /> PRO
                        </span>
                      )}
                    </div>
                    <div className="p-3 space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                        <span>{tile.id}</span>
                        <span className="text-purple-300">{tile.editionLabel}</span>
                      </div>
                      <div className="text-xs font-bold text-white truncate">{tile.defaultBrand}</div>
                      <button
                        type="button"
                        onClick={() => openTileInEditor(tile)}
                        className="w-full mt-1 py-2 rounded-lg bg-gradient-to-r from-[#7047EB] to-[#377DFF] text-[11px] font-bold text-white hover:opacity-95"
                      >
                        Use &amp; Edit Name ↗
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {libLimit < filtered.length && (
              <div className="pt-4 text-center">
                <button
                  type="button"
                  onClick={() => setLibLimit((n) => n + 40)}
                  className="px-7 py-3 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold"
                >
                  Load More Logos ({filtered.length - libLimit} remaining)
                </button>
              </div>
            )}
          </section>
        </main>
      )}

      {/* VIEW 2: LIVE COMPANY NAME & TAGLINE EDITOR */}
      {viewMode === "editor" && (
        <main className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Controls */}
          <div className="lg:col-span-5 rounded-3xl bg-[#0D111E] border border-white/10 p-6 space-y-4">
            <div className="text-sm font-bold text-amber-300 flex items-center gap-2">
              <Type className="w-4 h-4" /> Customize Your Company Name
            </div>
            <div>
              <label className="text-[10px] font-mono uppercase text-slate-400">Company Name</label>
              <input
                type="text"
                value={brandText}
                onChange={(e) => setBrandText(e.target.value)}
                placeholder="e.g. NEXVORA"
                className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white"
              />
            </div>
            <div>
              <label className="text-[10px] font-mono uppercase text-slate-400">Tagline / Category</label>
              <input
                type="text"
                value={subText}
                onChange={(e) => setSubText(e.target.value)}
                placeholder="e.g. GAMING / LUXURY"
                className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white"
              />
            </div>
            <div>
              <label className="text-[10px] font-mono uppercase text-slate-400">Metallic Typography Color</label>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                {TEXT_PALETTES.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setTextPalIdx(idx)}
                    className={`p-2 rounded-xl border flex items-center gap-2 text-xs ${
                      textPalIdx === idx ? "border-amber-400 bg-white/15" : "border-white/10 bg-white/5"
                    }`}
                  >
                    <span className="w-4 h-4 rounded-full" style={{ background: `linear-gradient(135deg, ${p.stops[0]}, ${p.stops[1]}, ${p.stops[2]})` }} />
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            {!activeVideoUrl ? (
              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => handleDownload("png")}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#7047EB] to-[#377DFF] text-xs font-bold flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" /> Download PNG
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("library")}
                  className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold"
                >
                  Pick Another
                </button>
              </div>
            ) : (
              <a
                href={activeVideoUrl}
                download="nexvora_animated_logo.mp4"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#7047EB] to-[#377DFF] text-xs font-bold flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" /> Download Animated MP4
              </a>
            )}
          </div>

          {/* Right Live Preview */}
          <div className="lg:col-span-7 rounded-3xl bg-[#0D111E] border border-white/10 p-5 flex flex-col items-center">
            {activeVideoUrl ? (
              <div className="w-full max-w-[460px] rounded-2xl overflow-hidden bg-black border border-white/15 p-3 text-center">
                <video src={activeVideoUrl} autoPlay loop muted playsInline className="w-full rounded-xl" />
                <div
                  className="mt-3 font-serif font-black text-3xl tracking-[0.18em]"
                  style={{
                    backgroundImage: `linear-gradient(180deg, ${textPal.stops[0]}, ${textPal.stops[1]}, ${textPal.stops[2]})`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {brandText.toUpperCase()}
                </div>
                {subText && (
                  <div className="text-xs font-mono tracking-[0.3em] mt-1" style={{ color: textPal.accent }}>
                    {subText.toUpperCase()}
                  </div>
                )}
              </div>
            ) : (
              <div className="relative w-full max-w-[460px] aspect-square rounded-2xl overflow-hidden bg-[#05060A] border border-white/15 shadow-2xl">
                {previewDataUrl && <img src={previewDataUrl} alt={brandText} className="w-full h-full object-contain" />}
                {!isPro && (
                  <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/75 border border-white/10 text-[9px] font-mono text-slate-300">
                    Free Download adds NEXVORA N behind logo
                  </div>
                )}
              </div>
            )}
          </div>
        </main>
      )}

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
              className="w-full max-w-lg rounded-3xl bg-[#111522] border border-white/15 p-7 space-y-5 shadow-2xl"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase text-amber-300">
                    <Crown className="w-3.5 h-3.5" /> NEXVORA STUDIO PRO
                  </span>
                  <h2 className="font-serif text-3xl mt-1">Unlock All 1,000 Collage Logos</h2>
                  <p className="text-sm text-slate-300 mt-1">
                    Subscription: <strong className="text-white">₹1,000 / 2 Months</strong>{" "}
                    (<strong className="text-blue-300">$12 USD / 2 Months</strong>)
                  </p>
                </div>
                <button type="button" onClick={() => setShowUpgradeModal(false)} className="p-2 rounded-full bg-white/10">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ul className="grid grid-cols-2 gap-2 text-xs text-slate-200 bg-white/5 rounded-2xl p-4 border border-white/10">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> All 1,000 Collage Logos</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Animated Video/GIF Logos</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> Zero Watermark Downloads</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /> 2048px Ultra-HD Export</li>
              </ul>

              {buySubmitted ? (
                <div className="rounded-2xl bg-emerald-500/15 border border-emerald-400/30 p-5 text-center space-y-2">
                  <ShieldCheck className="w-8 h-8 text-emerald-400 mx-auto" />
                  <div className="font-bold">2-Month Pro Request Sent!</div>
                  <p className="text-xs text-slate-300">Check your email from <strong>kaustubh.dev05@gmail.com</strong>.</p>
                </div>
              ) : (
                <form onSubmit={handlePurchaseRequest} className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <input type="text" required value={buyName} onChange={(e) => setBuyName(e.target.value)} placeholder="Your Name" className="px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white" />
                    <input type="email" required value={buyEmail} onChange={(e) => setBuyEmail(e.target.value)} placeholder="Your Email" className="px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white" />
                  </div>
                  <button type="submit" className="w-full py-3.5 rounded-full bg-white text-[#05060A] font-bold text-sm hover:bg-amber-300">
                    Subscribe Pro — ₹1,000 / 2 Months ($12)
                  </button>
                </form>
              )}

              <form onSubmit={handleActivateLicense} className="pt-4 border-t border-white/10 space-y-2.5">
                <div className="text-xs font-mono uppercase text-slate-400 flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-[#60A5FA]" /> Enter Pro Key
                </div>
                <div className="flex gap-2">
                  <input type="text" value={licenseInput} onChange={(e) => setLicenseInput(e.target.value)} placeholder="Enter Pro Key" className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white uppercase font-mono" />
                  <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#7047EB] text-white text-xs font-bold">Activate</button>
                </div>
                {licenseMsg && <p className="text-xs text-emerald-300">{licenseMsg}</p>}
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
