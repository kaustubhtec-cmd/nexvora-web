"use client";

import React, { useEffect, useRef } from "react";

export type CinemaStyleId =
  | "golden-aura"
  | "neon-gaming"
  | "cyber-pulse"
  | "emerald-luxe";

export interface CinemaLogoPreset {
  id: string;
  name: string;
  category: string;
  defaultBrand: string;
  defaultSub: string;
  imageUrl: string;
  fx: CinemaStyleId;
  textGradient: [string, string, string];
  accentColor: string;
  proOnly?: boolean;
}

export const CINEMA_LOGO_PRESETS: CinemaLogoPreset[] = [
  {
    id: "cinema-royal-lion",
    name: "Royal Golden Lion 3D",
    category: "Luxury & Fashion",
    defaultBrand: "ROYAL",
    defaultSub: "LUXURY COLLECTION",
    imageUrl: "/assets/cinema-logos/royal-lion.svg",
    fx: "golden-aura",
    textGradient: ["#FFF3B0", "#E5B84B", "#9A6B16"],
    accentColor: "#FACC15",
    proOnly: false,
  },
  {
    id: "cinema-neon-assassin",
    name: "NEXVORA Gaming Neon 3D",
    category: "Gaming & Esports",
    defaultBrand: "NEXVORA",
    defaultSub: "GAMING",
    imageUrl: "/assets/cinema-logos/neon-assassin.svg",
    fx: "neon-gaming",
    textGradient: ["#FFFFFF", "#E2E8F0", "#94A3B8"],
    accentColor: "#A855F7",
    proOnly: false,
  },
  {
    id: "cinema-golden-phoenix",
    name: "Molten Gold Phoenix 3D",
    category: "Sports & Esports",
    defaultBrand: "PHOENIX",
    defaultSub: "ELITE ATHLETICS",
    imageUrl: "/assets/cinema-logos/golden-phoenix.svg",
    fx: "golden-aura",
    textGradient: ["#FEF08A", "#F59E0B", "#B45309"],
    accentColor: "#38BDF8",
    proOnly: true,
  },
  {
    id: "cinema-cyber-wolf",
    name: "Cyber Circuit Wolf 3D",
    category: "Technology & AI",
    defaultBrand: "APEX AI",
    defaultSub: "NEURAL SYSTEMS",
    imageUrl: "/assets/cinema-logos/cyber-wolf.svg",
    fx: "cyber-pulse",
    textGradient: ["#E0F2FE", "#60A5FA", "#2563EB"],
    accentColor: "#38BDF8",
    proOnly: true,
  },
  {
    id: "cinema-imperial-crown",
    name: "Imperial Diamond Crown 3D",
    category: "Fashion & Perfume",
    defaultBrand: "SOVEREIGN",
    defaultSub: "PARFUMS DE LUXE",
    imageUrl: "/assets/cinema-logos/imperial-crown.svg",
    fx: "golden-aura",
    textGradient: ["#FFFBEB", "#FCD34D", "#B45309"],
    accentColor: "#FDE047",
    proOnly: true,
  },
  {
    id: "cinema-royal-owl",
    name: "Royal Wisdom Owl 3D",
    category: "Education & Brands",
    defaultBrand: "NIGHT OWL",
    defaultSub: "STUDIO & ACADEMY",
    imageUrl: "/assets/cinema-logos/royal-owl.svg",
    fx: "emerald-luxe",
    textGradient: ["#ECFDF5", "#FCD34D", "#059669"],
    accentColor: "#34D399",
    proOnly: true,
  },
];

interface CinematicLogoCanvasProps {
  preset: CinemaLogoPreset;
  brandText: string;
  subText: string;
  scale?: number;
  offsetX?: number;
  offsetY?: number;
  isPro: boolean;
}

export function CinematicLogoCanvas({
  preset,
  brandText,
  subText,
  scale = 1,
  offsetX = 0,
  offsetY = 0,
  isPro,
}: CinematicLogoCanvasProps) {
  const particleCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // 60fps Swirling Golden/Neon Light Trails & Floating Embers Canvas
  useEffect(() => {
    const canvas = particleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    const W = (canvas.width = 640);
    const H = (canvas.height = 480);
    const cx = W / 2;
    const cy = H * 0.44;

    const palette =
      preset.fx === "neon-gaming"
        ? ["#A855F7", "#38BDF8", "#EC4899", "#FFFFFF"]
        : preset.fx === "cyber-pulse"
        ? ["#38BDF8", "#6366F1", "#A855F7", "#FFFFFF"]
        : preset.fx === "emerald-luxe"
        ? ["#34D399", "#FCD34D", "#10B981", "#FFFFFF"]
        : ["#FACC15", "#F59E0B", "#FFF3B0", "#EA580C"];

    const embers = Array.from({ length: 65 }, (_, i) => ({
      angle: Math.random() * Math.PI * 2,
      rx: 110 + Math.random() * 170,
      ry: 55 + Math.random() * 85,
      speed: (0.008 + Math.random() * 0.015) * (i % 2 === 0 ? 1 : -1),
      size: 1.1 + Math.random() * 2.4,
      color: palette[i % palette.length],
      alpha: 0.35 + Math.random() * 0.65,
    }));

    let tick = 0;
    const render = () => {
      tick += 0.025;
      ctx.clearRect(0, 0, W, H);

      // Sweeping Orbital Light Ribbon (like ROYAL Lion & NEXVORA Gaming videos)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.18 + Math.sin(tick * 0.6) * 0.05);
      ctx.beginPath();
      ctx.ellipse(0, 12, 235, 86, 0, tick, tick + Math.PI * 1.15);
      ctx.strokeStyle = palette[0];
      ctx.lineWidth = 3.2;
      ctx.shadowColor = palette[0];
      ctx.shadowBlur = 22;
      ctx.globalAlpha = 0.68;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(0, 12, 210, 74, 0, tick + Math.PI, tick + Math.PI * 2.05);
      ctx.strokeStyle = palette[1];
      ctx.lineWidth = 2.2;
      ctx.shadowColor = palette[1];
      ctx.shadowBlur = 18;
      ctx.globalAlpha = 0.52;
      ctx.stroke();
      ctx.restore();

      // Floating Glowing Sparks / Embers
      for (const e of embers) {
        e.angle += e.speed;
        const x = cx + Math.cos(e.angle) * e.rx;
        const y = cy + Math.sin(e.angle) * e.ry;
        ctx.beginPath();
        ctx.arc(x, y, e.size, 0, Math.PI * 2);
        ctx.fillStyle = e.color;
        ctx.shadowColor = e.color;
        ctx.shadowBlur = 10;
        ctx.globalAlpha = e.alpha * (0.65 + 0.35 * Math.sin(tick * 3 + e.angle));
        ctx.fill();
      }

      // Pulsing Diamond Star Flare under Brand Typography
      const flareScale = 0.85 + 0.25 * Math.sin(tick * 2.5);
      const fy = H * 0.88;
      ctx.save();
      ctx.translate(cx, fy);
      ctx.scale(flareScale, flareScale);
      const grad = ctx.createRadialGradient(0, 0, 1, 0, 0, 34);
      grad.addColorStop(0, "#FFFFFF");
      grad.addColorStop(0.3, palette[0]);
      grad.addColorStop(1, "transparent");
      ctx.fillStyle = grad;
      ctx.globalAlpha = 0.9;
      ctx.beginPath();
      ctx.arc(0, 0, 34, 0, Math.PI * 2);
      ctx.fill();

      // Horizontal light beam under text
      ctx.fillStyle = palette[0];
      ctx.globalAlpha = 0.65;
      ctx.fillRect(-165, -1, 330, 2);
      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [preset.fx]);

  const cleanBrand = (brandText === "YOUR BRAND" ? preset.defaultBrand : brandText || preset.defaultBrand)
    .toUpperCase()
    .slice(0, 18);
  const cleanSub = (subText || preset.defaultSub).toUpperCase().slice(0, 26);

  return (
    <div className="relative w-full h-full bg-[#05060A] overflow-hidden flex flex-col items-center justify-between py-4 px-5 select-none">
      {/* Animated Particle & Sweeping Energy Canvas */}
      <canvas
        ref={particleCanvasRef}
        className="pointer-events-none absolute inset-0 w-full h-full z-20 mix-blend-screen"
      />

      {/* 3D Sculpted Master Artwork */}
      <div
        className="relative z-10 w-[64%] aspect-square flex items-center justify-center transition-transform duration-200"
        style={{
          transform: `translate(${offsetX}px, ${offsetY}px) scale(${scale})`,
        }}
      >
        <img
          src={preset.imageUrl}
          alt={preset.name}
          className="w-full h-full object-contain drop-shadow-[0_0_32px_rgba(250,204,21,0.35)]"
        />
      </div>

      {/* 3D Beveled Metallic Brand Typography (Matches ROYAL & NEXVORA GAMING Videos) */}
      <div className="relative z-30 text-center -mt-3 pb-2">
        <div
          className="font-serif sm:font-display font-black text-3xl sm:text-5xl tracking-[0.14em] leading-none drop-shadow-[0_4px_14px_rgba(0,0,0,0.95)]"
          style={{
            backgroundImage: `linear-gradient(180deg, ${preset.textGradient[0]} 0%, ${preset.textGradient[1]} 52%, ${preset.textGradient[2]} 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {cleanBrand}
        </div>
        {cleanSub && (
          <div
            className="mt-1.5 text-[10px] sm:text-xs font-mono font-bold tracking-[0.34em]"
            style={{ color: preset.accentColor }}
          >
            {cleanSub}
          </div>
        )}
      </div>

      {!isPro && (
        <div className="absolute bottom-2 right-2 z-30 px-2.5 py-1 rounded-full bg-black/75 border border-white/10 text-[9px] font-mono text-slate-300">
          Free Download adds NEXVORA N behind logo
        </div>
      )}
    </div>
  );
}

/**
 * Exports any 3D Cinematic Animated Logo to High-Res PNG / JPG.
 * Free Plan -> Draws NEXVORA N Logo watermark BEHIND the 3D artwork & typography!
 * Pro Plan (₹1,000 / 2 Months) -> Zero Watermark, 2048px Ultra-HD!
 */
export async function exportCinematicLogoRaster(opts: {
  preset: CinemaLogoPreset;
  brandText: string;
  subText: string;
  format: "png" | "jpg";
  isPro: boolean;
}): Promise<string> {
  const { preset, brandText, subText, format, isPro } = opts;
  const W = isPro ? 2048 : 1024;
  const H = Math.round((W * 3) / 4);
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;

  // 1. Deep Obsidian Background
  ctx.fillStyle = "#05060A";
  ctx.fillRect(0, 0, W, H);

  // 2. Subtle Radial Glow Behind Emblem
  const glow = ctx.createRadialGradient(W / 2, H * 0.42, W * 0.04, W / 2, H * 0.42, W * 0.45);
  glow.addColorStop(0, preset.accentColor + "40");
  glow.addColorStop(1, "transparent");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // 3. FREE DOWNLOAD ONLY: Draw NEXVORA N Logo Watermark AT THE BACK (behind emblem & text)
  if (!isPro) {
    const wmSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="512" height="512">
      <ellipse cx="24" cy="24" rx="19" ry="10.5" transform="rotate(-24 24 24)" fill="none" stroke="#FFFFFF" stroke-width="1.8"/>
      <path d="M14 33V15L29.5 33V15" fill="none" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="square"/>
      <path d="M16.5 17.5L27 29.8" fill="none" stroke="#38BDF8" stroke-width="1.9" stroke-linecap="round"/>
      <path d="M39 7L40.2 10.8L44 12L40.2 13.2L39 17L37.8 13.2L34 12L37.8 10.8L39 7Z" fill="#38BDF8"/>
    </svg>`;
    const wmImg = await loadImg(URL.createObjectURL(new Blob([wmSvg], { type: "image/svg+xml" })));
    ctx.save();
    ctx.globalAlpha = 0.2;
    ctx.translate(W / 2, H * 0.48);
    ctx.rotate(-0.24);
    ctx.drawImage(wmImg, -W * 0.32, -W * 0.32, W * 0.64, W * 0.64);
    ctx.restore();
  }

  // 4. Draw 3D Master Emblem Artwork
  try {
    const art = await loadImg(preset.imageUrl);
    const artSize = H * 0.66;
    ctx.drawImage(art, (W - artSize) / 2, H * 0.06, artSize, artSize);
  } catch {}

  // 5. Draw 3D Metallic Brand Typography
  const cleanBrand = (brandText === "YOUR BRAND" ? preset.defaultBrand : brandText || preset.defaultBrand)
    .toUpperCase()
    .slice(0, 18);
  const cleanSub = (subText || preset.defaultSub).toUpperCase().slice(0, 26);

  const textGrad = ctx.createLinearGradient(0, H * 0.72, 0, H * 0.85);
  textGrad.addColorStop(0, preset.textGradient[0]);
  textGrad.addColorStop(0.55, preset.textGradient[1]);
  textGrad.addColorStop(1, preset.textGradient[2]);

  ctx.save();
  ctx.textAlign = "center";
  ctx.font = `900 ${Math.round(W * 0.085)}px Georgia, serif`;
  ctx.fillStyle = textGrad;
  ctx.shadowColor = "rgba(0,0,0,0.9)";
  ctx.shadowBlur = 18;
  ctx.fillText(cleanBrand, W / 2, H * 0.83);

  if (cleanSub) {
    ctx.font = `700 ${Math.round(W * 0.02)}px monospace`;
    ctx.fillStyle = preset.accentColor;
    ctx.fillText(cleanSub, W / 2, H * 0.89);
  }

  // Light flare line under text
  ctx.fillStyle = preset.accentColor;
  ctx.globalAlpha = 0.75;
  ctx.fillRect(W * 0.25, H * 0.92, W * 0.5, Math.max(2, W * 0.002));
  ctx.restore();

  const slug = cleanBrand.toLowerCase().replace(/[^a-z0-9]+/g, "_");
  const filename = `${slug}_3d_logo.${format}`;
  const a = document.createElement("a");
  a.download = filename;
  a.href = canvas.toDataURL(format === "jpg" ? "image/jpeg" : "image/png", 0.96);
  a.click();
  return filename;
}

function loadImg(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}
