export type CinemaFxType =
  | "golden-aura"
  | "neon-gaming"
  | "cyber-pulse"
  | "crimson-fire"
  | "emerald-luxe"
  | "platinum-ice";

export interface Cinema3DPalette {
  id: string;
  name: string;
  fx: CinemaFxType;
  bg: string;
  g1: string; // bright highlight
  g2: string; // mid metallic
  g3: string; // deep shadow
  dark1: string;
  dark2: string;
  glow: string;
  accent: string;
  textGrad: [string, string, string];
}

export const CINEMA_3D_PALETTES: Cinema3DPalette[] = [
  {
    id: "royal-gold",
    name: "Royal Gold",
    fx: "golden-aura",
    bg: "#05060A",
    g1: "#FFF7C2",
    g2: "#F5C85B",
    g3: "#8A5608",
    dark1: "#4A2C06",
    dark2: "#160D02",
    glow: "#FACC15",
    accent: "#FDE047",
    textGrad: ["#FFF7C2", "#F5C85B", "#9A620E"],
  },
  {
    id: "neon-gaming",
    name: "Neon Purple & Cyan",
    fx: "neon-gaming",
    bg: "#05060C",
    g1: "#E879F9",
    g2: "#7C3AED",
    g3: "#2563EB",
    dark1: "#1E1B4B",
    dark2: "#09071A",
    glow: "#A855F7",
    accent: "#38BDF8",
    textGrad: ["#FFFFFF", "#E2E8F0", "#94A3B8"],
  },
  {
    id: "molten-fire",
    name: "Molten Crimson",
    fx: "crimson-fire",
    bg: "#090406",
    g1: "#FEF08A",
    g2: "#F97316",
    g3: "#BE123C",
    dark1: "#450A0A",
    dark2: "#140305",
    glow: "#F97316",
    accent: "#FB7185",
    textGrad: ["#FEF08A", "#FB923C", "#E11D48"],
  },
  {
    id: "cyber-blue",
    name: "Electric Cyber Blue",
    fx: "cyber-pulse",
    bg: "#040812",
    g1: "#E0F2FE",
    g2: "#38BDF8",
    g3: "#1D4ED8",
    dark1: "#0F172A",
    dark2: "#020617",
    glow: "#38BDF8",
    accent: "#60A5FA",
    textGrad: ["#F0F9FF", "#60A5FA", "#1D4ED8"],
  },
  {
    id: "emerald-crown",
    name: "Emerald Gold Luxe",
    fx: "emerald-luxe",
    bg: "#040D0B",
    g1: "#ECFDF5",
    g2: "#34D399",
    g3: "#047857",
    dark1: "#064E3B",
    dark2: "#021F18",
    glow: "#10B981",
    accent: "#FCD34D",
    textGrad: ["#ECFDF5", "#6EE7B7", "#059669"],
  },
  {
    id: "platinum-chrome",
    name: "Platinum Chrome",
    fx: "platinum-ice",
    bg: "#07090F",
    g1: "#FFFFFF",
    g2: "#CBD5E1",
    g3: "#475569",
    dark1: "#1E293B",
    dark2: "#090D16",
    glow: "#94A3B8",
    accent: "#38BDF8",
    textGrad: ["#FFFFFF", "#CBD5E1", "#64748B"],
  },
  {
    id: "rose-gold",
    name: "Imperial Rose Gold",
    fx: "golden-aura",
    bg: "#0B0609",
    g1: "#FFF1F2",
    g2: "#FDA4AF",
    g3: "#9F1239",
    dark1: "#4C0519",
    dark2: "#17030A",
    glow: "#FB7185",
    accent: "#FDE68A",
    textGrad: ["#FFF1F2", "#FDA4AF", "#BE123C"],
  },
  {
    id: "violet-gold",
    name: "Royal Violet Gold",
    fx: "neon-gaming",
    bg: "#080512",
    g1: "#FEF08A",
    g2: "#C084FC",
    g3: "#581C87",
    dark1: "#2E1065",
    dark2: "#0D051F",
    glow: "#C084FC",
    accent: "#FACC15",
    textGrad: ["#FEF08A", "#D8B4FE", "#7E22CE"],
  },
];

export type Emblem3DKind =
  | "royal-lion"
  | "neon-assassin"
  | "molten-phoenix"
  | "cyber-wolf"
  | "imperial-crown"
  | "royal-owl"
  | "armored-dragon"
  | "diamond-crest"
  | "skyline-tower"
  | "samurai-mask"
  | "golden-tiger"
  | "hyper-car"
  | "ai-core"
  | "shield-crest"
  | "flame-chalice"
  | "coffee-ember"
  | "neon-skull"
  | "compass-globe"
  | "lotus-crown"
  | "winged-sword";

export type Backdrop3DStyle = "shield" | "wings" | "flames" | "hex-ring" | "orbit";

export interface Cinema3DTemplate {
  id: string;
  index: number;
  name: string;
  defaultBrand: string;
  defaultSub: string;
  category: string;
  categorySlug: string;
  style: string;
  emblem: Emblem3DKind;
  backdrop: Backdrop3DStyle;
  paletteIdx: number;
  hasCrown: boolean;
  proOnly: boolean;
}

export const CATEGORIES_20: {
  slug: string;
  name: string;
  emblems: Emblem3DKind[];
  palettes: number[];
  brands: string[];
  subs: string[];
}[] = [
  {
    slug: "gaming",
    name: "Gaming & Esports",
    emblems: ["neon-assassin", "armored-dragon", "neon-skull", "samurai-mask", "cyber-wolf"],
    palettes: [1, 2, 3, 7, 0],
    brands: ["NEXVORA", "PHANTOM", "VORTEX", "SHADOW", "APEX", "TITAN", "ROGUE", "VALKYR", "BLAZE", "STRIKE"],
    subs: ["GAMING", "ESPORTS", "PRO CLAN", "ARENA", "ELITE SQUAD"],
  },
  {
    slug: "fashion",
    name: "Luxury & Fashion",
    emblems: ["royal-lion", "imperial-crown", "diamond-crest", "lotus-crown", "molten-phoenix"],
    palettes: [0, 6, 7, 5, 4],
    brands: ["ROYAL", "CROWNZAIR", "AURELIA", "MAISON", "SOVEREIGN", "VELOUR", "NOIR", "ELIXIR", "VALEN", "SOLARIS"],
    subs: ["LUXURY COUTURE", "PARFUMS", "ATELIER", "ROYAL HOUSE", "SIGNATURE"],
  },
  {
    slug: "animals",
    name: "Animals & Mascots",
    emblems: ["royal-lion", "golden-tiger", "cyber-wolf", "royal-owl", "molten-phoenix"],
    palettes: [0, 2, 1, 3, 4],
    brands: ["KING LION", "APEX WOLF", "NIGHT OWL", "GOLD TIGER", "FIRE HAWK", "ALPHA", "SAVAGE", "PREDATOR", "FANG", "BEAST"],
    subs: ["PRO MASCOT", "WILD SERIES", "ROYAL CREST", "ELITE", "ORIGINALS"],
  },
  {
    slug: "technology",
    name: "Technology & AI",
    emblems: ["ai-core", "cyber-wolf", "compass-globe", "diamond-crest", "shield-crest"],
    palettes: [3, 1, 5, 7, 4],
    brands: ["NEXORA", "QUANTUM", "SYNTH AI", "HYPERION", "AETHER", "KINETIC", "ORBITAL", "NEURAL", "CYBERIX", "VECTOR"],
    subs: ["AI SYSTEMS", "FUTURE TECH", "DIGITAL CORE", "ROBOTICS", "CLOUD LABS"],
  },
  {
    slug: "business",
    name: "Business & Corporate",
    emblems: ["shield-crest", "imperial-crown", "diamond-crest", "skyline-tower", "royal-lion"],
    palettes: [0, 5, 3, 4, 7],
    brands: ["SOVEREIGN", "ATLAS", "PINNACLE", "SUMMIT", "MERIDIAN", "VENTURE", "STRATOS", "NEXUS", "GLOBAL", "PRIME"],
    subs: ["ENTERPRISE", "HOLDINGS", "GLOBAL GROUP", "PARTNERS", "ADVISORY"],
  },
  {
    slug: "real-estate",
    name: "Real Estate & Builders",
    emblems: ["skyline-tower", "imperial-crown", "shield-crest", "diamond-crest", "royal-lion"],
    palettes: [0, 5, 3, 4, 6],
    brands: ["NEXVORA", "MONOLITH", "SKYLINE", "ESTATE", "TOWERS", "HORIZON", "LEGACY", "CROWN", "APEX", "URBAN"],
    subs: ["BUILDERS", "LUXURY HOMES", "REALTY", "ARCHITECTS", "INFRASTRUCTURE"],
  },
  {
    slug: "sports",
    name: "Sports & Fitness",
    emblems: ["molten-phoenix", "golden-tiger", "winged-sword", "royal-lion", "shield-crest"],
    palettes: [2, 0, 3, 1, 5],
    brands: ["TITAN", "IRON FORGE", "KINETIC", "APEX FIT", "PULSE", "OLYMPUS", "SPARTA", "STRIKE", "VANGUARD", "AURA"],
    subs: ["ATHLETICS", "FITNESS CLUB", "PRO GYM", "PERFORMANCE", "CHAMPIONS"],
  },
  {
    slug: "education",
    name: "Education & University",
    emblems: ["royal-owl", "shield-crest", "imperial-crown", "compass-globe", "winged-sword"],
    palettes: [0, 4, 3, 7, 5],
    brands: ["AETHERIS", "VERITAS", "LUMINA", "ACADIA", "MINERVA", "OXFORD", "SOLARIS", "SCHOLAR", "CREST", "NOVA"],
    subs: ["UNIVERSITY", "ACADEMY", "INSTITUTE", "GLOBAL COLLEGE", "EXCELLENCE"],
  },
  {
    slug: "hotel",
    name: "Hotels & Hospitality",
    emblems: ["imperial-crown", "lotus-crown", "royal-lion", "diamond-crest", "skyline-tower"],
    palettes: [0, 6, 4, 7, 5],
    brands: ["PALACE", "GRAND", "IMPERIAL", "AURELIA", "REGENCY", "ELYSIUM", "MAJESTIC", "RIVIERA", "CROWN", "OASIS"],
    subs: ["LUXURY RESORT", "GRAND HOTEL", "HOSPITALITY", "SUITES", "ROYAL STAY"],
  },
  {
    slug: "restaurant",
    name: "Restaurant & Food",
    emblems: ["flame-chalice", "imperial-crown", "armored-dragon", "royal-lion", "lotus-crown"],
    palettes: [2, 0, 6, 4, 5],
    brands: ["EMBER", "SAVOR", "FLAME", "SAFFRON", "ROYAL DINE", "NOIR GRILL", "HARVEST", "GOLD FORK", "VELVET", "SPICE"],
    subs: ["FINE DINING", "STEAKHOUSE", "CULINARY", "KITCHEN", "LOUNGE"],
  },
  {
    slug: "automotive",
    name: "Automotive & Racing",
    emblems: ["hyper-car", "molten-phoenix", "winged-sword", "shield-crest", "golden-tiger"],
    palettes: [2, 5, 0, 3, 1],
    brands: ["VELOCITY", "APEX GT", "TURBO", "IGNITE", "CARBON", "VORTEX", "HYPER", "NITRO", "STALLION", "DRIVE"],
    subs: ["MOTORSPORT", "SUPERCAR", "PERFORMANCE", "GARAGE", "RACING"],
  },
  {
    slug: "beauty",
    name: "Beauty & Wellness",
    emblems: ["lotus-crown", "diamond-crest", "imperial-crown", "molten-phoenix", "royal-owl"],
    palettes: [6, 0, 7, 4, 5],
    brands: ["LUMINA", "AURA", "VELVET", "SERENITY", "ELIXIR", "GLOW", "BLOSSOM", "SOLIS", "DIVINE", "PURE"],
    subs: ["BEAUTY LAB", "LUXURY SPA", "COSMETICS", "WELLNESS", "SKINCARE"],
  },
  {
    slug: "finance",
    name: "Finance & Banking",
    emblems: ["shield-crest", "royal-lion", "imperial-crown", "diamond-crest", "skyline-tower"],
    palettes: [0, 4, 3, 5, 7],
    brands: ["AUREUS", "VAULT", "SOVEREIGN", "BULLION", "MERIDIAN", "APEX CAP", "TRUST", "VERTEX", "GOLDMAN", "PRIME"],
    subs: ["PRIVATE WEALTH", "CAPITAL", "FINANCE", "INVESTMENTS", "BANKING"],
  },
  {
    slug: "coffee",
    name: "Coffee & Cafe",
    emblems: ["coffee-ember", "flame-chalice", "imperial-crown", "royal-owl", "lotus-crown"],
    palettes: [0, 2, 6, 4, 5],
    brands: ["ROAST", "AROMA", "BREW KING", "GOLD BEAN", "VELVET CUP", "EMBER CAFE", "NOIR BREW", "CREMA", "ARTISAN", "CEDAR"],
    subs: ["ROASTERY", "ARTISAN CAFE", "ESPRESSO BAR", "CRAFT COFFEE", "LOUNGE"],
  },
  {
    slug: "music",
    name: "Music & Entertainment",
    emblems: ["neon-skull", "neon-assassin", "winged-sword", "molten-phoenix", "diamond-crest"],
    palettes: [1, 7, 2, 3, 0],
    brands: ["PULSE", "SONIC", "BASSLINE", "NEON BEAT", "ECHO", "RHYTHM", "VIBE", "AUDIO X", "STUDIO 9", "RECORDS"],
    subs: ["ENTERTAINMENT", "RECORDS", "SOUND LAB", "LIVE EVENTS", "PRODUCTIONS"],
  },
  {
    slug: "travel",
    name: "Travel & Aviation",
    emblems: ["compass-globe", "molten-phoenix", "imperial-crown", "skyline-tower", "winged-sword"],
    palettes: [3, 0, 4, 5, 1],
    brands: ["HORIZON", "VOYAGER", "SKYWARD", "ATLAS", "ODYSSEY", "ZENITH", "AERO", "NOMAD", "GLOBAL", "JETSET"],
    subs: ["LUXURY TRAVEL", "AVIATION", "EXPEDITIONS", "TOURS", "AIRWAYS"],
  },
  {
    slug: "hospital",
    name: "Healthcare & Medical",
    emblems: ["shield-crest", "lotus-crown", "ai-core", "compass-globe", "diamond-crest"],
    palettes: [3, 4, 5, 0, 6],
    brands: ["VITALIS", "MEDCORE", "AURA CARE", "PULSE MED", "NOVA HEALTH", "SERENE", "LIFEPRO", "ZENITH", "PRIME MED", "APEX"],
    subs: ["HEALTHCARE", "MEDICAL", "CLINIC", "DIAGNOSTICS", "WELLNESS"],
  },
  {
    slug: "construction",
    name: "Construction & Infra",
    emblems: ["skyline-tower", "shield-crest", "winged-sword", "royal-lion", "diamond-crest"],
    palettes: [0, 2, 5, 3, 4],
    brands: ["IRONCLAD", "TITAN", "NEXVORA", "MONOLITH", "FORGE", "STRUCTA", "APEX BUILD", "SOLID", "PRIME", "CREST"],
    subs: ["CONSTRUCTION", "ENGINEERING", "INFRA", "BUILDERS", "STEEL WORKS"],
  },
  {
    slug: "pets",
    name: "Pet Care & Royal Pets",
    emblems: ["cyber-wolf", "royal-lion", "golden-tiger", "royal-owl", "lotus-crown"],
    palettes: [0, 6, 4, 3, 1],
    brands: ["ROYAL PAW", "NOBLE PET", "ALPHA DOG", "GOLD CAT", "PAW LUXE", "FUR KING", "VITAL PET", "BARK CO", "PRIDE", "HAVEN"],
    subs: ["PET CARE", "ROYAL GROOM", "VET CLINIC", "PET BOUTIQUE", "NUTRITION"],
  },
  {
    slug: "nature",
    name: "Nature & Eco Luxury",
    emblems: ["lotus-crown", "royal-owl", "compass-globe", "molten-phoenix", "diamond-crest"],
    palettes: [4, 0, 3, 6, 5],
    brands: ["VERDANT", "TERRA", "SOLAR", "BOTANICA", "FLORA", "EDEN", "GAIA", "PURE EARTH", "BLOOM", "ECO LUXE"],
    subs: ["ORGANICS", "ECO LUXURY", "BOTANICALS", "SUSTAINABLE", "NATURE"],
  },
];

const STYLES_LIST = ["3D Emblem", "Neon Mascot", "Royal Crest", "Cyber Shield", "Metallic Badge"];
const BACKDROPS_LIST: Backdrop3DStyle[] = ["shield", "wings", "flames", "hex-ring", "orbit"];

let cached1000: Cinema3DTemplate[] | null = null;

/**
 * Generates ALL 1,000 Unique High-Graphic 3D Animated Logos (20 Categories × 50 Designs = 1,000)
 */
export function getAll1000Cinema3DLogos(): Cinema3DTemplate[] {
  if (cached1000) return cached1000;
  const list: Cinema3DTemplate[] = [];
  let counter = 1;

  for (const cat of CATEGORIES_20) {
    for (let i = 0; i < 50; i++) {
      const brand = cat.brands[i % cat.brands.length];
      const sub = cat.subs[Math.floor(i / 10) % cat.subs.length];
      const emblem = cat.emblems[i % cat.emblems.length];
      const paletteIdx = cat.palettes[Math.floor(i / 2) % cat.palettes.length];
      const backdrop = BACKDROPS_LIST[(i + Math.floor(i / 5)) % BACKDROPS_LIST.length];
      const style = STYLES_LIST[i % STYLES_LIST.length];
      const id = `NX3D-${String(counter).padStart(4, "0")}`;

      list.push({
        id,
        index: counter,
        name: `${brand} · ${style}`,
        defaultBrand: brand,
        defaultSub: sub,
        category: cat.name,
        categorySlug: cat.slug,
        style,
        emblem,
        backdrop,
        paletteIdx,
        hasCrown: i % 3 === 0 || emblem === "royal-lion" || emblem === "imperial-crown",
        proOnly: i >= 1, // First 20 (1 per category) are Free to try; all 1,000 unlocked with ₹1,000 / 2-Mo Pro!
      });
      counter++;
    }
  }

  cached1000 = list;
  return list;
}

/**
 * Builds the Ultra-High-Graphic 3D Sculpted Metallic & Neon SVG Emblem
 * with multi-stop 3D gradients, drop shadows, glow filters, back shields/flames/wings,
 * and optional beveled 3D brand typography (for instant crisp previews AND 2K downloads!).
 */
export function buildCinema3DEmblemSvg(opts: {
  template: Cinema3DTemplate;
  brandText?: string;
  subText?: string;
  paletteOverride?: Cinema3DPalette;
  includeText?: boolean;
  includeBackWatermark?: boolean;
  scale?: number;
  offsetX?: number;
  offsetY?: number;
  rotation?: number;
  transparentBg?: boolean;
}): string {
  const {
    template,
    brandText,
    subText,
    paletteOverride,
    includeText = true,
    includeBackWatermark = false,
    scale = 1,
    offsetX = 0,
    offsetY = 0,
    rotation = 0,
    transparentBg = false,
  } = opts;

  const pal = paletteOverride || CINEMA_3D_PALETTES[template.paletteIdx];
  const uid = template.id.replace(/[^a-zA-Z0-9]/g, "");
  const cleanBrand = (brandText && brandText !== "YOUR BRAND" ? brandText : template.defaultBrand)
    .toUpperCase()
    .slice(0, 18)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;");
  const cleanSub = (subText || template.defaultSub)
    .toUpperCase()
    .slice(0, 26)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;");

  const defs = `
    <defs>
      <linearGradient id="m_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${pal.g1}"/>
        <stop offset="32%" stop-color="${pal.g2}"/>
        <stop offset="62%" stop-color="${pal.g3}"/>
        <stop offset="86%" stop-color="${pal.g1}"/>
        <stop offset="100%" stop-color="${pal.dark1}"/>
      </linearGradient>
      <linearGradient id="d_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${pal.dark1}"/>
        <stop offset="100%" stop-color="${pal.dark2}"/>
      </linearGradient>
      <linearGradient id="t_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${pal.textGrad[0]}"/>
        <stop offset="52%" stop-color="${pal.textGrad[1]}"/>
        <stop offset="100%" stop-color="${pal.textGrad[2]}"/>
      </linearGradient>
      <radialGradient id="g_${uid}" cx="50%" cy="44%" r="52%">
        <stop offset="0%" stop-color="${pal.glow}" stop-opacity="0.46"/>
        <stop offset="55%" stop-color="${pal.g3}" stop-opacity="0.16"/>
        <stop offset="100%" stop-color="${pal.bg}" stop-opacity="0"/>
      </radialGradient>
      <filter id="gl_${uid}" x="-35%" y="-35%" width="170%" height="170%">
        <feGaussianBlur stdDeviation="6" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>`;

  // Back-layer NEXVORA N Logo watermark (ONLY when Free user downloads)
  const backWatermark = includeBackWatermark
    ? `<g opacity="0.19" transform="translate(256, 224) rotate(-16) scale(5.6) translate(-24, -24)">
        <ellipse cx="24" cy="24" rx="19" ry="10.5" transform="rotate(-24 24 24)" fill="none" stroke="#FFFFFF" stroke-width="1.8"/>
        <path d="M14 33V15L29.5 33V15" fill="none" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="square"/>
        <path d="M16.5 17.5L27 29.8" fill="none" stroke="#38BDF8" stroke-width="1.9" stroke-linecap="round"/>
        <path d="M39 7L40.2 10.8L44 12L40.2 13.2L39 17L37.8 13.2L34 12L37.8 10.8L39 7Z" fill="#38BDF8"/>
      </g>`
    : "";

  // 3D Backdrop Layer (Shield / Flames / Wings / Hex Ring / Orbital Energy)
  let backdropSvg = "";
  if (template.backdrop === "shield") {
    backdropSvg = `<path d="M256 54 L388 106 L366 292 L256 364 L146 292 L124 106 Z" fill="url(#d_${uid})" stroke="url(#m_${uid})" stroke-width="9" stroke-linejoin="round"/>
      <path d="M256 76 L366 120 L348 278 L256 338 L164 278 L146 120 Z" fill="none" stroke="${pal.accent}" stroke-width="2" opacity="0.6"/>`;
  } else if (template.backdrop === "flames") {
    backdropSvg = `<g filter="url(#gl_${uid})" opacity="0.82">
        <path d="M112 310 C54 220 90 116 178 82 C128 148 128 224 156 290 Z" fill="${pal.glow}"/>
        <path d="M400 310 C458 220 422 116 334 82 C384 148 384 224 356 290 Z" fill="${pal.accent}"/>
      </g>
      <circle cx="256" cy="206" r="126" fill="url(#d_${uid})" stroke="url(#m_${uid})" stroke-width="6"/>`;
  } else if (template.backdrop === "wings") {
    backdropSvg = `<path d="M256 190 C182 128 96 106 46 138 C98 184 144 212 204 234 Z" fill="url(#m_${uid})" opacity="0.92"/>
      <path d="M256 190 C330 128 416 106 466 138 C414 184 368 212 308 234 Z" fill="url(#m_${uid})" opacity="0.92"/>
      <path d="M240 226 C174 202 116 206 86 244 C134 264 178 270 226 266 Z" fill="url(#d_${uid})" stroke="url(#m_${uid})" stroke-width="3"/>
      <path d="M272 226 C338 202 396 206 426 244 C378 264 334 270 286 266 Z" fill="url(#d_${uid})" stroke="url(#m_${uid})" stroke-width="3"/>`;
  } else if (template.backdrop === "hex-ring") {
    backdropSvg = `<polygon points="256,56 388,132 388,284 256,360 124,284 124,132" fill="url(#d_${uid})" stroke="url(#m_${uid})" stroke-width="8" stroke-linejoin="round"/>
      <polygon points="256,78 368,142 368,274 256,338 144,274 144,142" fill="none" stroke="${pal.accent}" stroke-width="2" opacity="0.65"/>`;
  } else {
    backdropSvg = `<ellipse cx="256" cy="212" rx="188" ry="68" transform="rotate(-18 256 212)" fill="none" stroke="url(#m_${uid})" stroke-width="4" filter="url(#gl_${uid})" opacity="0.85"/>
      <ellipse cx="256" cy="212" rx="164" ry="56" transform="rotate(14 256 212)" fill="none" stroke="${pal.accent}" stroke-width="2.2" opacity="0.6"/>`;
  }

  // Optional Sculpted 3D Crown on Top
  const crownSvg = template.hasCrown
    ? `<g transform="translate(256, 78)" filter="url(#gl_${uid})">
        <polygon points="-56,28 -70,-24 -26,8 0,-42 26,8 70,-24 56,28" fill="url(#m_${uid})" stroke="${pal.g1}" stroke-width="2.5" stroke-linejoin="round"/>
        <rect x="-58" y="28" width="116" height="12" rx="6" fill="url(#m_${uid})"/>
        <circle cx="0" cy="-48" r="6" fill="${pal.g1}"/>
      </g>`
    : "";

  // Core 3D Sculpted Hero Emblem
  const e = template.emblem;
  let heroSvg = "";
  if (e === "royal-lion" || e === "golden-tiger") {
    heroSvg = `<g transform="translate(256, 212)">
      <path d="M0 -92 C58 -92 106 -52 114 8 C122 64 94 116 48 146 L0 166 L-48 146 C-94 116 -122 64 -114 8 C-106 -52 -58 -92 0 -92 Z" fill="url(#d_${uid})" stroke="url(#m_${uid})" stroke-width="5"/>
      <path d="M-74 -48 C-112 -28 -122 24 -98 68 C-82 40 -72 22 -56 6 Z" fill="url(#m_${uid})"/>
      <path d="M74 -48 C112 -28 122 24 98 68 C82 40 72 22 56 6 Z" fill="url(#m_${uid})"/>
      <path d="M-56 -32 L0 -54 L56 -32 L64 34 L30 92 L0 112 L-30 92 L-64 34 Z" fill="url(#m_${uid})" opacity="0.95"/>
      <polygon points="-44,2 -14,10 -24,22 -48,14" fill="${pal.g1}" filter="url(#gl_${uid})"/>
      <polygon points="44,2 14,10 24,22 48,14" fill="${pal.g1}" filter="url(#gl_${uid})"/>
      <polygon points="-16,44 16,44 0,66" fill="${pal.dark2}" stroke="${pal.g1}" stroke-width="2"/>
      <path d="M-34 74 Q0 100 34 74" fill="none" stroke="${pal.dark2}" stroke-width="5" stroke-linecap="round"/>
    </g>`;
  } else if (e === "neon-assassin" || e === "samurai-mask") {
    heroSvg = `<g transform="translate(256, 214)">
      <path d="M0 -98 C62 -92 86 -28 76 58 L104 114 L-104 114 L-76 58 C-86 -28 -62 -92 0 -98 Z" fill="url(#d_${uid})" stroke="url(#m_${uid})" stroke-width="5"/>
      <path d="M0 -72 C42 -66 56 -14 44 52 L0 80 L-44 52 C-56 -14 -42 -66 0 -72 Z" fill="${pal.bg}" stroke="${pal.accent}" stroke-width="3"/>
      <path d="M-38 22 L0 10 L38 22 L30 66 L0 80 L-30 66 Z" fill="url(#d_${uid})" stroke="url(#m_${uid})" stroke-width="2.5"/>
      <polygon points="-34,-8 -8,4 -16,14 -38,4" fill="${pal.accent}" filter="url(#gl_${uid})"/>
      <polygon points="34,-8 8,4 16,14 38,4" fill="${pal.accent}" filter="url(#gl_${uid})"/>
    </g>`;
  } else if (e === "molten-phoenix" || e === "royal-owl") {
    heroSvg = `<g transform="translate(256, 212)">
      <path d="M0 -94 L38 -42 L22 10 L52 94 L0 148 L-52 94 L-22 10 L-38 -42 Z" fill="url(#d_${uid})" stroke="url(#m_${uid})" stroke-width="5"/>
      <polygon points="0,-72 28,-28 0,44 -28,-28" fill="url(#m_${uid})"/>
      <circle cx="-18" cy="-22" r="9" fill="${pal.accent}" filter="url(#gl_${uid})"/>
      <circle cx="18" cy="-22" r="9" fill="${pal.accent}" filter="url(#gl_${uid})"/>
      <polygon points="0,-6 12,18 0,38 -12,18" fill="${pal.g1}"/>
    </g>`;
  } else if (e === "cyber-wolf" || e === "armored-dragon") {
    heroSvg = `<g transform="translate(256, 214)">
      <polygon points="-86,-94 -30,-34 0,-48 30,-34 86,-94 74,18 104,54 0,148 -104,54 -74,18" fill="url(#d_${uid})" stroke="url(#m_${uid})" stroke-width="5" stroke-linejoin="round"/>
      <polygon points="-58,-24 0,10 58,-24 34,74 0,122 -34,74" fill="url(#m_${uid})" opacity="0.88"/>
      <polygon points="-48,14 -12,30 -22,42 -54,28" fill="${pal.accent}" filter="url(#gl_${uid})"/>
      <polygon points="48,14 12,30 22,42 54,28" fill="${pal.accent}" filter="url(#gl_${uid})"/>
    </g>`;
  } else if (e === "imperial-crown" || e === "diamond-crest") {
    heroSvg = `<g transform="translate(256, 214)">
      <polygon points="-76,-54 76,-54 124,6 0,128 -124,6" fill="url(#d_${uid})" stroke="url(#m_${uid})" stroke-width="6" stroke-linejoin="round"/>
      <polygon points="-54,-54 54,-54 76,6 0,118 -76,6" fill="url(#m_${uid})" opacity="0.82"/>
      <line x1="-124" y1="6" x2="124" y2="6" stroke="${pal.g1}" stroke-width="3"/>
      <polygon points="0,-24 22,6 0,38 -22,6" fill="${pal.g1}" filter="url(#gl_${uid})"/>
    </g>`;
  } else if (e === "skyline-tower") {
    heroSvg = `<g transform="translate(256, 218)">
      <polygon points="-84,84 -84,-22 -30,-52 -30,84" fill="url(#d_${uid})" stroke="url(#m_${uid})" stroke-width="4.5"/>
      <polygon points="-30,84 -30,-94 30,-62 30,84" fill="url(#m_${uid})" stroke="${pal.g1}" stroke-width="3.5"/>
      <polygon points="30,84 30,-14 84,-42 84,84" fill="url(#d_${uid})" stroke="url(#m_${uid})" stroke-width="4.5"/>
      <rect x="-106" y="84" width="212" height="10" rx="5" fill="${pal.accent}"/>
    </g>`;
  } else if (e === "lotus-crown" || e === "flame-chalice" || e === "coffee-ember") {
    heroSvg = `<g transform="translate(256, 218)">
      <path d="M0 -92 C38 -44 38 30 0 74 C-38 30 -38 -44 0 -92 Z" fill="url(#m_${uid})" stroke="${pal.g1}" stroke-width="3"/>
      <path d="M0 74 C-72 56 -104 -8 -74 -62 C-34 -38 -12 16 0 74 Z" fill="url(#d_${uid})" stroke="url(#m_${uid})" stroke-width="4"/>
      <path d="M0 74 C72 56 104 -8 74 -62 C34 -38 12 16 0 74 Z" fill="url(#d_${uid})" stroke="url(#m_${uid})" stroke-width="4"/>
      <circle cx="0" cy="-12" r="14" fill="${pal.accent}" filter="url(#gl_${uid})"/>
    </g>`;
  } else {
    // High-Graphic 3D Futuristic Emblem / Crest / Core
    const initials = cleanBrand.split(/\s+/).slice(0, 2).map((w) => w[0]).join("") || "N";
    heroSvg = `<g transform="translate(256, 214)">
      <circle cx="0" cy="0" r="94" fill="url(#d_${uid})" stroke="url(#m_${uid})" stroke-width="7"/>
      <circle cx="0" cy="0" r="72" fill="none" stroke="${pal.accent}" stroke-width="2.5" stroke-dasharray="10 6"/>
      <text x="0" y="28" text-anchor="middle" font-family="Space Grotesk, Georgia, serif" font-weight="900" font-size="74" fill="url(#m_${uid})" filter="url(#gl_${uid})">${initials}</text>
    </g>`;
  }

  const tf = `translate(${offsetX}, ${offsetY}) translate(256, 206) rotate(${rotation}) scale(${scale}) translate(-256, -206)`;

  // 3D Beveled Metallic Brand Typography + Glowing Star Flare Line
  const textBlock = includeText
    ? `<g>
        <text x="256" y="426" text-anchor="middle" font-family="Georgia, Space Grotesk, serif" font-weight="900" font-size="48" letter-spacing="7" fill="url(#t_${uid})">${cleanBrand}</text>
        <text x="256" y="456" text-anchor="middle" font-family="monospace" font-weight="700" font-size="13" letter-spacing="5" fill="${pal.accent}">${cleanSub}</text>
        <line x1="96" y1="474" x2="416" y2="474" stroke="${pal.glow}" stroke-width="2" opacity="0.7"/>
        <path d="M256 462 L260 471 L269 474 L260 477 L256 486 L252 477 L243 474 L252 471 Z" fill="#FFFFFF" filter="url(#gl_${uid})"/>
      </g>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
    ${defs}
    ${transparentBg ? "" : `<rect width="512" height="512" fill="${pal.bg}"/>`}
    ${transparentBg ? "" : `<circle cx="256" cy="212" r="245" fill="url(#g_${uid})"/>`}
    ${backWatermark}
    <g transform="${tf}">
      ${backdropSvg}
      ${heroSvg}
      ${crownSvg}
    </g>
    ${textBlock}
  </svg>`;
}
