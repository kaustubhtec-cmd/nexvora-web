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
  xPct: number;
  yPct: number;
  wPct: number;
  hPct: number;
  emblemCropTop: number;
  emblemCropBottom: number;
  proOnly: boolean;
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
  { label: "Original HD", css: "none" },
  { label: "Royal Gold Tint", css: "sepia(0.35) saturate(1.45) contrast(1.08)" },
  { label: "Cyber Neon", css: "hue-rotate(28deg) saturate(1.5) contrast(1.1)" },
  { label: "Molten Fire", css: "hue-rotate(-32deg) saturate(1.6) contrast(1.08)" },
  { label: "Arctic Blue", css: "hue-rotate(155deg) saturate(1.3) contrast(1.08)" },
];

let cachedTiles: CollageLogoTile[] | null = null;

export function getCollage1000Tiles(): CollageLogoTile[] {
  if (cachedTiles) return cachedTiles;

  const base: Omit<CollageLogoTile, "id" | "editionLabel" | "cssFilter" | "proOnly">[] = [];

  base.push({
    key: "royal-hd",
    name: "ROYAL Golden Crowned Lion HD",
    defaultBrand: "ROYAL",
    defaultTag: "LUXURY EDITION",
    category: "Fashion & Luxury",
    sheet: "/assets/logo-collages/royal-lion-hd.jpg",
    xPct: 0,
    yPct: 0,
    wPct: 1,
    hPct: 1,
    emblemCropTop: 0.04,
    emblemCropBottom: 0.67,
  });

  for (let i = 0; i < 50; i++) {
    const col = i % 10;
    const row = Math.floor(i / 10);
    base.push({
      key: `gaming-${i + 1}`,
      name: `${GAMING_NAMES[i]} Gaming Logo`,
      defaultBrand: GAMING_NAMES[i],
      defaultTag: "GAMING",
      category: "Gaming & Esports",
      sheet: "/assets/logo-collages/gaming-50.jpg",
      xPct: col * 0.1,
      yPct: row * 0.2,
      wPct: 0.1,
      hPct: 0.2,
      emblemCropTop: 0.14,
      emblemCropBottom: 0.72,
    });
  }

  for (let i = 0; i < 50; i++) {
    const col = i % 10;
    const row = Math.floor(i / 10);
    base.push({
      key: `realestate-${i + 1}`,
      name: `${REAL_ESTATE_NAMES[i]} Real Estate`,
      defaultBrand: REAL_ESTATE_NAMES[i],
      defaultTag: "REAL ESTATE",
      category: "Real Estate & Builders",
      sheet: "/assets/logo-collages/realestate-50.jpg",
      xPct: col * 0.1,
      yPct: row * 0.2,
      wPct: 0.1,
      hPct: 0.2,
      emblemCropTop: 0.14,
      emblemCropBottom: 0.62,
    });
  }

  for (let i = 0; i < 50; i++) {
    const col = i % 10;
    const row = Math.floor(i / 10);
    base.push({
      key: `food-${i + 1}`,
      name: `${FOOD_COFFEE_NAMES[i]}`,
      defaultBrand: FOOD_COFFEE_NAMES[i],
      defaultTag: "FOOD & COFFEE",
      category: "Food & Coffee",
      sheet: "/assets/logo-collages/food-fashion-100.jpg",
      xPct: col * 0.0495,
      yPct: 0.335 + row * 0.13,
      wPct: 0.0495,
      hPct: 0.13,
      emblemCropTop: 0.16,
      emblemCropBottom: 0.66,
    });
  }

  for (let i = 0; i < 50; i++) {
    const col = i % 10;
    const row = Math.floor(i / 10);
    base.push({
      key: `fashion-${i + 1}`,
      name: `${FASHION_BIZ_NAMES[i]}`,
      defaultBrand: FASHION_BIZ_NAMES[i],
      defaultTag: "FASHION & LUXURY",
      category: "Fashion & Luxury",
      sheet: "/assets/logo-collages/food-fashion-100.jpg",
      xPct: 0.505 + col * 0.0495,
      yPct: 0.335 + row * 0.13,
      wPct: 0.0495,
      hPct: 0.13,
      emblemCropTop: 0.16,
      emblemCropBottom: 0.66,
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
        proOnly: num > 12, // First 12 real collage logos free to try; all 1,000 unlocked with ₹1,000 / 2-Mo Pro!
      });
      num++;
    }
  }
  cachedTiles = out;
  return out;
}

export function renderCollageTileToCanvas(opts: {
  tile: CollageLogoTile;
  brandText: string;
  subText: string;
  textColorStops: [string, string, string];
  accentColor: string;
  includeBackWatermark: boolean;
  size?: number;
}): Promise<string> {
  const {
    tile,
    brandText,
    subText,
    textColorStops,
    accentColor,
    includeBackWatermark,
    size = 1024,
  } = opts;

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = async () => {
      const W = size;
      const H = size;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d")!;

      ctx.fillStyle = "#05060A";
      ctx.fillRect(0, 0, W, H);

      // FREE DOWNLOAD ONLY: Draw NEXVORA N Logo watermark behind the logo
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
          ctx.translate(W / 2, H * 0.45);
          ctx.rotate(-0.22);
          ctx.drawImage(wmImg, -W * 0.34, -W * 0.34, W * 0.68, W * 0.68);
          ctx.restore();
        } catch {}
      }

      // Slice exact emblem from collage sheet (skipping top-left cell number & bottom text)
      const cellX = img.naturalWidth * tile.xPct;
      const cellY = img.naturalHeight * tile.yPct;
      const cellW = img.naturalWidth * tile.wPct;
      const cellH = img.naturalHeight * tile.hPct;

      const sx = cellX + cellW * 0.08;
      const sy = cellY + cellH * tile.emblemCropTop;
      const sw = cellW * 0.84;
      const sh = cellH * (tile.emblemCropBottom - tile.emblemCropTop);

      if (tile.cssFilter && tile.cssFilter !== "none") {
        ctx.filter = tile.cssFilter;
      }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      const maxW = W * 0.78;
      const maxH = H * 0.68;
      const ratio = Math.min(maxW / sw, maxH / sh);
      const dw = Math.round(sw * ratio);
      const dh = Math.round(sh * ratio);
      const dx = Math.round((W - dw) / 2);
      const dy = Math.round(H * 0.05 + (maxH - dh) / 2);

      ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
      ctx.filter = "none";

      // Soft bottom vignette
      const fade = ctx.createLinearGradient(0, H * 0.65, 0, H);
      fade.addColorStop(0, "rgba(5,6,10,0)");
      fade.addColorStop(0.55, "rgba(5,6,10,0.9)");
      fade.addColorStop(1, "#05060A");
      ctx.fillStyle = fade;
      ctx.fillRect(0, H * 0.65, W, H * 0.35);

      // Crisp metallic bottom Company Name & Tagline
      const cleanBrand = (brandText || tile.defaultBrand).trim().toUpperCase().slice(0, 22);
      const cleanSub = (subText || tile.defaultTag).trim().toUpperCase().slice(0, 32);

      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const grad = ctx.createLinearGradient(0, H * 0.77, 0, H * 0.86);
      grad.addColorStop(0, textColorStops[0]);
      grad.addColorStop(0.55, textColorStops[1]);
      grad.addColorStop(1, textColorStops[2]);

      ctx.font = `900 ${Math.round(W * 0.082)}px Georgia, serif`;
      ctx.fillStyle = grad;
      ctx.shadowColor = "rgba(0,0,0,0.95)";
      ctx.shadowBlur = 18;
      ctx.fillText(cleanBrand, W / 2, H * 0.82, W * 0.9);

      if (cleanSub) {
        ctx.font = `700 ${Math.round(W * 0.022)}px monospace`;
        ctx.fillStyle = accentColor;
        ctx.fillText(cleanSub, W / 2, H * 0.895, W * 0.88);
      }

      const lineGrad = ctx.createLinearGradient(W * 0.22, H * 0.94, W * 0.78, H * 0.94);
      lineGrad.addColorStop(0, "transparent");
      lineGrad.addColorStop(0.5, accentColor);
      lineGrad.addColorStop(1, "transparent");
      ctx.fillStyle = lineGrad;
      ctx.fillRect(W * 0.22, H * 0.94, W * 0.56, Math.max(2, W * 0.003));
      ctx.restore();

      resolve(canvas.toDataURL("image/png", 1.0));
    };
    img.onerror = () => resolve("");
    img.src = tile.sheet;
  });
}
