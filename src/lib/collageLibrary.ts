export interface AnimatedVideoLogo {
  id: string;
  name: string;
  category: string;
  videoUrl: string;
  defaultBrand: string;
  defaultTag: string;
}

export interface CollageLogoTile {
  id: string;
  key: string;
  name: string;
  defaultBrand: string;
  defaultTag: string;
  category: string;
  editionLabel: string;
  cssFilter: string;
  sheet: string;
  // Exact normalized crop box (0..1) isolating ONLY the clean emblem artwork (zero numbers, zero borders, zero old text!)
  cropX: number;
  cropY: number;
  cropW: number;
  cropH: number;
  proOnly: boolean;
}

export interface CanvaTextStyle {
  brandText: string;
  subText: string;
  fontFamily: string;
  fontSize: number; // 42..120
  letterSpacing: number; // 0..24
  textY: number; // 650..920 (out of 1024)
  textX: number; // -200..200 offset from center
  emblemScale: number; // 0.65..1.25
  emblemY: number; // -80..80
  textColorStops: [string, string, string];
  solidTextColor: string; // "" = use metallic gradient
  accentColor: string;
  italic: boolean;
  showDivider: boolean;
}

export const ANIMATED_VIDEO_LOGOS: AnimatedVideoLogo[] = [
  {
    id: "VID-01",
    name: "Royal Lion Animated Video",
    category: "Animated Video / GIF",
    videoUrl: "/assets/logo-collages/animated-logo-1.mp4",
    defaultBrand: "ROYAL",
    defaultTag: "LUXURY EDITION",
  },
  {
    id: "VID-02",
    name: "NEXVORA Gaming Animated",
    category: "Animated Video / GIF",
    videoUrl: "/assets/logo-collages/animated-logo-2.mp4",
    defaultBrand: "NEXVORA",
    defaultTag: "GAMING",
  },
];

export const COLLAGE_SHOWCASE_SHEETS = [
  { id: "sheet-master", title: "NEXVORA 500 Master Collection", image: "/assets/logo-collages/master-collection.jpg", category: "All" },
  { id: "sheet-gaming", title: "50 Esports & Gaming Mascots", image: "/assets/logo-collages/gaming-50.jpg", category: "Gaming & Esports" },
  { id: "sheet-realestate", title: "50 Real Estate & Builders", image: "/assets/logo-collages/realestate-50.jpg", category: "Real Estate & Builders" },
  { id: "sheet-food-fashion", title: "100 Food, Coffee & Fashion", image: "/assets/logo-collages/food-fashion-100.jpg", category: "Fashion & Luxury" },
];

const GAMING_NAMES = [
  "SHADOW", "LEGEND", "ASSASSIN", "ROYAL", "DRAGON", "WOLF", "SKULL", "PANTHER", "NINJA", "CYBER",
  "DEMON", "ANGEL", "REAPER", "PHOENIX", "MAGE", "SAMURAI", "ALIEN", "PIRATE", "ROBOT", "TIGER",
  "EAGLE", "BEAR", "SHARK", "RAM", "KNIGHT", "SPACE", "INFERNO", "ICE", "FENIX", "RANGER",
  "GAMER PRO", "ESPORTS", "RIVAL", "GAME ON", "KILLER", "FROST", "HAWK", "DEATH", "PANTHER X", "FUTURE",
  "VOID", "DRAGON X", "WOLF X", "NINJA X", "FIRE", "CROWN", "DEVIL", "SOLDIER", "MYSTIC", "NEXUS",
];

const REAL_ESTATE_NAMES = [
  "BUILDERS", "REAL ESTATE", "DEVELOPERS", "PROPERTIES", "LUXURY LIVING", "HOMES", "GROUP", "PROPERTY", "SKYLINE", "ESTATES",
  "INFRASTRUCTURE", "RESIDENCES", "TOWERS", "GREEN HOMES", "COMMERCIAL", "REALTY", "PREMIUM HOMES", "VILLAS", "CITY", "INVEST",
  "REAL VALUE", "N GROUP", "APEX DEV", "CARE HOMES", "BUILT FOR LIFE", "DREAM HOMES", "RESIDENTIAL", "BUY SELL", "LUXURY N", "FUTURE ESTATE",
  "INFRA PRO", "PROPERTIES X", "CAPITAL", "GREEN BUILD", "CONSTRUCTION", "DREAM BIG", "TOWNSHIP", "DEVELOPMENT", "STRONGER", "BUSINESS",
  "REALTORS", "CONSTRUCTIONS", "PREMIUM VILLA", "INVEST SMART", "BETTER REALTY", "GROW THRIVE", "ELEGANT HOMES", "ROYAL ESTATES", "GREATNESS", "TOGETHER",
];

const FOOD_COFFEE_NAMES = [
  "ROYAL CAFE", "LION COFFEE", "CROWN BISTRO", "GOLDEN BEAN", "ROYAL BITES", "NEXVORA CAFE", "KINGS KITCHEN", "LION DINER", "PREMIUM DINER", "ELITE CAFE",
  "FOOD COURT", "CAFE EMPIRE", "GOURMET", "TASTE KING", "FOOD PALACE", "LION GRILL", "ROYAL SNACKS", "COFFEE HUB", "LION BAKERY", "GOLD ROAST",
  "COFFEE KING", "FUSION FOOD", "ROYAL SWEETS", "CAFE ROYAL", "TASTE HOUSE", "ROYAL DINER", "TASTY BITES", "FOOD CLUB", "DESSERTS", "CREMA",
  "ROYAL TEA", "CAFE DELIGHT", "FOOD GALAXY", "THE BISTRO", "ROYAL GRILL", "CAFE LEGEND", "GOURMET HOUSE", "FOOD LEGACY", "ROYAL DRINKS", "SPICE",
  "BEAN KINGS", "FOOD HUB", "ROYAL PIZZA", "CAFE MAJESTY", "TASTE EMPIRE", "SWEET SPOT", "DINER ROYAL", "CAFE ROYALTY", "FOOD CROWN", "SAVOR",
];

const FASHION_BIZ_NAMES = [
  "LUXURY FASHION", "ROYAL PERFUME", "BEAUTY EMPIRE", "GLAMOUR", "FASHION HOUSE", "STYLE ICON", "TRENDY BRAND", "ELEGANCE", "BEAUTY QUEEN", "COSMETICS",
  "ROYAL BEAUTY", "PERFUME PALACE", "FASHION WORLD", "MAKEUP STUDIO", "STYLE STUDIO", "LUXE BRAND", "THE BOUTIQUE", "BEAUTY HUB", "FASHION GALAXY", "GOLD BOUTIQUE",
  "ICONIC STYLE", "PERFUME LEGEND", "BEAUTY LUXURY", "ATELIER", "TREND MARKET", "STYLE ZONE", "ROYAL TRENDS", "BEAUTY STUDIO", "GLAM BOUTIQUE", "LUXURY BRANDS",
  "ELEGANCE PRO", "PERFUME WORLD", "BEAUTY EXPERT", "STYLE LAB", "BOUTIQUE", "GLOW BEAUTY", "LUXE STYLE", "ROYAL CRAFT", "MAKEUP ZONE", "STYLE EMPIRE",
  "TREND FASHION", "BEAUTY CROWN", "PERFUME STUDIO", "FASHION ICON", "LUXURY STYLE", "BEAUTY PALACE", "FASHION HUB", "STYLE HOUSE", "ELEGANT BEAUTY", "ROYAL STYLE",
];

const COLOR_EDITIONS = [
  { label: "Original HD", css: "contrast(1.1) saturate(1.12) brightness(1.03)" },
  { label: "Royal Gold Tint", css: "sepia(0.32) saturate(1.5) contrast(1.12)" },
  { label: "Cyber Neon", css: "hue-rotate(28deg) saturate(1.55) contrast(1.12)" },
  { label: "Molten Fire", css: "hue-rotate(-32deg) saturate(1.6) contrast(1.12)" },
  { label: "Arctic Blue", css: "hue-rotate(155deg) saturate(1.35) contrast(1.12)" },
];

let cachedTiles: CollageLogoTile[] | null = null;

/**
 * Helper to compute an inset emblem-only bounding box inside a grid cell
 * so ZERO cell numbers, ZERO grid borders, and ZERO old bottom labels appear!
 */
function cellEmblemBox(
  originX: number,
  originY: number,
  gridW: number,
  gridH: number,
  cols: number,
  rows: number,
  col: number,
  row: number,
  padLeft: number,
  padRight: number,
  padTop: number,
  padBottom: number
) {
  const cellW = gridW / cols;
  const cellH = gridH / rows;
  const cx = originX + col * cellW;
  const cy = originY + row * cellH;
  return {
    cropX: cx + cellW * padLeft,
    cropY: cy + cellH * padTop,
    cropW: cellW * (1 - padLeft - padRight),
    cropH: cellH * (1 - padTop - padBottom),
  };
}

export function getCollage1000Tiles(): CollageLogoTile[] {
  if (cachedTiles) return cachedTiles;

  const base: Omit<CollageLogoTile, "id" | "editionLabel" | "cssFilter" | "proOnly">[] = [];

  // 0. Flagship Full HD Royal Golden Lion (clean emblem only, zero old ROYAL text)
  base.push({
    key: "royal-hd",
    name: "ROYAL Golden Crowned Lion HD",
    defaultBrand: "ROYAL",
    defaultTag: "LUXURY EDITION",
    category: "Fashion & Luxury",
    sheet: "/assets/logo-collages/royal-lion-hd.jpg",
    cropX: 0.16,
    cropY: 0.04,
    cropW: 0.68,
    cropH: 0.64,
  });

  // 1. 50 Gaming Logos (gaming-50.jpg: 10×5 grid — inset skips top-left number & bottom text!)
  for (let i = 0; i < 50; i++) {
    const col = i % 10;
    const row = Math.floor(i / 10);
    const box = cellEmblemBox(0, 0, 1, 1, 10, 5, col, row, 0.12, 0.08, 0.14, 0.30);
    base.push({
      key: `gaming-${i + 1}`,
      name: `${GAMING_NAMES[i]} Gaming`,
      defaultBrand: GAMING_NAMES[i],
      defaultTag: "GAMING",
      category: "Gaming & Esports",
      sheet: "/assets/logo-collages/gaming-50.jpg",
      ...box,
    });
  }

  // 2. 50 Real Estate & Builders Logos (realestate-50.jpg: 10×5 grid — inset skips top-left number & bottom text!)
  for (let i = 0; i < 50; i++) {
    const col = i % 10;
    const row = Math.floor(i / 10);
    const box = cellEmblemBox(0, 0, 1, 1, 10, 5, col, row, 0.11, 0.09, 0.14, 0.39);
    base.push({
      key: `realestate-${i + 1}`,
      name: `${REAL_ESTATE_NAMES[i]}`,
      defaultBrand: REAL_ESTATE_NAMES[i],
      defaultTag: "REAL ESTATE",
      category: "Real Estate & Builders",
      sheet: "/assets/logo-collages/realestate-50.jpg",
      ...box,
    });
  }

  // 3. 50 Food & Coffee Logos (food-fashion-100.jpg left half: 10×5 grid in y 0.335..0.985)
  for (let i = 0; i < 50; i++) {
    const col = i % 10;
    const row = Math.floor(i / 10);
    const box = cellEmblemBox(0.004, 0.338, 0.488, 0.645, 10, 5, col, row, 0.15, 0.12, 0.18, 0.36);
    base.push({
      key: `food-${i + 1}`,
      name: `${FOOD_COFFEE_NAMES[i]}`,
      defaultBrand: FOOD_COFFEE_NAMES[i],
      defaultTag: "FOOD & COFFEE",
      category: "Food & Coffee",
      sheet: "/assets/logo-collages/food-fashion-100.jpg",
      ...box,
    });
  }

  // 4. 50 Fashion & Business Logos (food-fashion-100.jpg right half: 10×5 grid in y 0.335..0.985)
  for (let i = 0; i < 50; i++) {
    const col = i % 10;
    const row = Math.floor(i / 10);
    const box = cellEmblemBox(0.506, 0.338, 0.490, 0.645, 10, 5, col, row, 0.15, 0.12, 0.18, 0.36);
    base.push({
      key: `fashion-${i + 1}`,
      name: `${FASHION_BIZ_NAMES[i]}`,
      defaultBrand: FASHION_BIZ_NAMES[i],
      defaultTag: "FASHION & LUXURY",
      category: "Fashion & Luxury",
      sheet: "/assets/logo-collages/food-fashion-100.jpg",
      ...box,
    });
  }

  const out: CollageLogoTile[] = [];
  let num = 1;
  for (let eIdx = 0; eIdx < COLOR_EDITIONS.length; eIdx++) {
    const ed = COLOR_EDITIONS[eIdx];
    for (let bIdx = 0; bIdx < base.length && out.length < 1000; bIdx++) {
      out.push({
        ...base[bIdx],
        id: `NX-${String(num).padStart(4, "0")}`,
        editionLabel: ed.label,
        cssFilter: ed.css,
        proOnly: num > 12,
      });
      num++;
    }
  }
  cachedTiles = out;
  return out;
}

/**
 * Renders an individual isolated emblem + Canva-style editable text onto a crisp HD canvas.
 * - Cleanly isolates the emblem with radial feathering so there are ZERO boxy borders or numbers.
 * - Applies clarity enhancement (contrast + saturation + crisp smoothing).
 * - Renders user's custom Canva-style Company Name & Tagline at exact position, font, spacing, color.
 */
export function renderCanvaCollageLogo(opts: {
  tile: CollageLogoTile;
  textStyle: CanvaTextStyle;
  includeBackWatermark: boolean;
  size?: number;
}): Promise<string> {
  const { tile, textStyle, includeBackWatermark, size = 1024 } = opts;

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = async () => {
      const W = size;
      const H = size;
      const scaleF = size / 1024;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d")!;

      // Pure obsidian background
      ctx.fillStyle = "#05060A";
      ctx.fillRect(0, 0, W, H);

      // Subtle studio spotlight glow behind emblem
      const spot = ctx.createRadialGradient(W / 2, H * 0.4, W * 0.04, W / 2, H * 0.4, W * 0.44);
      spot.addColorStop(0, `${textStyle.accentColor}26`);
      spot.addColorStop(1, "rgba(5,6,10,0)");
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, W, H);

      // FREE DOWNLOAD ONLY: NEXVORA N Logo watermark behind the emblem
      if (includeBackWatermark) {
        const wmSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="512" height="512">
          <ellipse cx="24" cy="24" rx="19" ry="10.5" transform="rotate(-24 24 24)" fill="none" stroke="#FFFFFF" stroke-width="1.8"/>
          <path d="M14 33V15L29.5 33V15" fill="none" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="square"/>
          <path d="M16.5 17.5L27 29.8" fill="none" stroke="#38BDF8" stroke-width="1.9" stroke-linecap="round"/>
          <path d="M39 7L40.2 10.8L44 12L40.2 13.2L39 17L37.8 13.2L34 12L37.8 10.8L39 7Z" fill="#38BDF8"/>
        </svg>`;
        try {
          const wmImg = await new Promise<HTMLImageElement>((res, rej) => {
            const wi = new Image();
            wi.onload = () => res(wi);
            wi.onerror = rej;
            wi.src = URL.createObjectURL(new Blob([wmSvg], { type: "image/svg+xml" }));
          });
          ctx.save();
          ctx.globalAlpha = 0.2;
          ctx.translate(W / 2, H * 0.46);
          ctx.rotate(-0.22);
          ctx.drawImage(wmImg, -W * 0.34, -W * 0.34, W * 0.68, W * 0.68);
          ctx.restore();
        } catch {}
      }

      // Draw cleanly cut individual emblem onto an offscreen canvas with soft oval edge feathering
      const sx = img.naturalWidth * tile.cropX;
      const sy = img.naturalHeight * tile.cropY;
      const sw = img.naturalWidth * tile.cropW;
      const sh = img.naturalHeight * tile.cropH;

      const baseBox = W * 0.66 * textStyle.emblemScale;
      const ratio = Math.min(baseBox / sw, baseBox / sh);
      const dw = Math.round(sw * ratio);
      const dh = Math.round(sh * ratio);
      const dx = Math.round((W - dw) / 2);
      const dy = Math.round(H * 0.06 + (H * 0.64 - dh) / 2 + textStyle.emblemY * scaleF);

      const off = document.createElement("canvas");
      off.width = dw;
      off.height = dh;
      const octx = off.getContext("2d")!;
      octx.imageSmoothingEnabled = true;
      octx.imageSmoothingQuality = "high";
      octx.filter = tile.cssFilter || "contrast(1.1) saturate(1.12) brightness(1.03)";
      octx.drawImage(img, sx, sy, sw, sh, 0, 0, dw, dh);
      octx.filter = "none";

      // Soft radial mask around edges so emblem blends seamlessly into #05060A with zero rectangular box edges
      octx.globalCompositeOperation = "destination-in";
      const mask = octx.createRadialGradient(dw / 2, dh / 2, Math.min(dw, dh) * 0.32, dw / 2, dh / 2, Math.max(dw, dh) * 0.56);
      mask.addColorStop(0, "rgba(0,0,0,1)");
      mask.addColorStop(0.78, "rgba(0,0,0,0.96)");
      mask.addColorStop(1, "rgba(0,0,0,0)");
      octx.fillStyle = mask;
      octx.fillRect(0, 0, dw, dh);

      ctx.drawImage(off, dx, dy);

      // Canva-Style Live Editable Brand Name & Tagline Typography
      const cleanBrand = (textStyle.brandText || "").trim().toUpperCase().slice(0, 26);
      const cleanSub = (textStyle.subText || "").trim().toUpperCase().slice(0, 38);
      const tx = W / 2 + textStyle.textX * scaleF;
      const ty = textStyle.textY * scaleF;
      const fontPx = Math.round(textStyle.fontSize * scaleF);

      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      if (cleanBrand) {
        ctx.font = `${textStyle.italic ? "italic " : ""}900 ${fontPx}px ${textStyle.fontFamily}`;
        ctx.shadowColor = "rgba(0,0,0,0.95)";
        ctx.shadowBlur = 18 * scaleF;

        if (textStyle.solidTextColor) {
          ctx.fillStyle = textStyle.solidTextColor;
        } else {
          const grad = ctx.createLinearGradient(0, ty - fontPx * 0.55, 0, ty + fontPx * 0.55);
          grad.addColorStop(0, textStyle.textColorStops[0]);
          grad.addColorStop(0.55, textStyle.textColorStops[1]);
          grad.addColorStop(1, textStyle.textColorStops[2]);
          ctx.fillStyle = grad;
        }

        // Draw with custom letter spacing
        drawSpacedText(ctx, cleanBrand, tx, ty, textStyle.letterSpacing * scaleF, W * 0.9);
      }

      if (cleanSub) {
        const subPx = Math.round(22 * scaleF);
        ctx.shadowBlur = 8 * scaleF;
        ctx.font = `700 ${subPx}px monospace`;
        ctx.fillStyle = textStyle.accentColor;
        drawSpacedText(ctx, cleanSub, tx, ty + fontPx * 0.72, 6 * scaleF, W * 0.88);
      }

      if (textStyle.showDivider && (cleanBrand || cleanSub)) {
        const lineY = ty + fontPx * (cleanSub ? 1.12 : 0.72);
        const lg = ctx.createLinearGradient(tx - W * 0.26, lineY, tx + W * 0.26, lineY);
        lg.addColorStop(0, "transparent");
        lg.addColorStop(0.5, textStyle.accentColor);
        lg.addColorStop(1, "transparent");
        ctx.fillStyle = lg;
        ctx.fillRect(tx - W * 0.26, lineY, W * 0.52, Math.max(2, 3 * scaleF));
      }
      ctx.restore();

      resolve(canvas.toDataURL("image/png", 1.0));
    };
    img.onerror = () => resolve("");
    img.src = tile.sheet;
  });
}

function drawSpacedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  y: number,
  spacing: number,
  maxWidth: number
) {
  if (!spacing || spacing <= 0) {
    ctx.fillText(text, centerX, y, maxWidth);
    return;
  }
  const chars = Array.from(text);
  const widths = chars.map((c) => ctx.measureText(c).width);
  const totalWidth = widths.reduce((a, b) => a + b, 0) + spacing * (chars.length - 1);
  const scaleX = totalWidth > maxWidth ? maxWidth / totalWidth : 1;

  ctx.save();
  ctx.translate(centerX, y);
  ctx.scale(scaleX, 1);
  let curX = -totalWidth / 2;
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], curX + widths[i] / 2, 0);
    curX += widths[i] + spacing;
  }
  ctx.restore();
}
