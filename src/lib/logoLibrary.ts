export interface StudioTheme {
  id: string;
  name: string;
  bg: string;
  primary: string;
  secondary: string;
  text: string;
}

export const STUDIO_THEMES: StudioTheme[] = [
  { id: "gold", name: "Royal Gold", bg: "#0B0E17", primary: "#E5C16C", secondary: "#B8892E", text: "#FFFFFF" },
  { id: "electric", name: "Electric Blue", bg: "#090D18", primary: "#60A5FA", secondary: "#2563EB", text: "#FFFFFF" },
  { id: "purple", name: "Studio Purple", bg: "#0F0B1E", primary: "#A78BFA", secondary: "#7047EB", text: "#FFFFFF" },
  { id: "platinum", name: "Platinum Silver", bg: "#0D1017", primary: "#F1F5F9", secondary: "#94A3B8", text: "#FFFFFF" },
  { id: "emerald", name: "Emerald Luxe", bg: "#071311", primary: "#34D399", secondary: "#059669", text: "#ECFDF5" },
  { id: "crimson", name: "Crimson Crown", bg: "#14090C", primary: "#FB7185", secondary: "#E11D48", text: "#FFF1F2" },
  { id: "ivory", name: "Ivory Obsidian", bg: "#F8FAFC", primary: "#0F172A", secondary: "#2563EB", text: "#0F172A" },
  { id: "amber", name: "Solar Ember", bg: "#130D07", primary: "#FBBF24", secondary: "#EA580C", text: "#FFFBEB" },
];

export type IconKind =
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
  | "orbit"
  | "flame"
  | "lotus"
  | "monogram";

export const LIBRARY_CATEGORIES = [
  "All",
  "Technology",
  "Luxury & Fashion",
  "Gaming & Esports",
  "Business",
  "Food & Cafe",
  "Real Estate",
  "Education",
  "Fitness",
  "Nature & Eco",
  "Finance",
  "Creative Studio",
] as const;

export type LibraryCategory = (typeof LIBRARY_CATEGORIES)[number];

export interface LogoTemplateItem {
  id: string;
  index: number;
  name: string;
  tagline: string;
  category: Exclude<LibraryCategory, "All">;
  icon: IconKind;
  themeIdx: number;
  variantIdx: number;
  frameStyle: "none" | "circle" | "hex" | "square" | "badge";
  fontStyle: "sans" | "serif" | "mono";
  proOnly: boolean;
}

const CATEGORY_SEEDS: Record<
  Exclude<LibraryCategory, "All">,
  { prefixes: string[]; suffixes: string[]; icons: IconKind[]; taglines: string[] }
> = {
  Technology: {
    prefixes: ["NEX", "VORA", "QUANT", "CYBER", "AETHER", "SYNTH", "HYPER", "NOVA", "KINET", "ORBIT"],
    suffixes: ["LABS", "AI", "TECH", "CORE", "CLOUD", "SYSTEMS", "DATA", "IO", "GRID"],
    icons: ["tech", "orbit", "rocket", "shield", "monogram"],
    taglines: ["FUTURE ENGINEERED", "AI SYSTEMS", "DIGITAL CORE", "NEXT GEN TECH"],
  },
  "Luxury & Fashion": {
    prefixes: ["AURE", "CROWN", "VELOUR", "MAISON", "NOIR", "SOVEREIGN", "ELIXIR", "SOLARIS", "VALEN", "LUMI"],
    suffixes: ["ATELIER", "COUTURE", "PARFUMS", "HOUSE", "LUXE", "ROYALE", "STUDIO", "PARIS", "MILAN"],
    icons: ["crown", "diamond", "lotus", "monogram", "owl"],
    taglines: ["HAUTE COUTURE", "TIMELESS LUXURY", "FINE FRAGRANCE", "SIGNATURE EDITION"],
  },
  "Gaming & Esports": {
    prefixes: ["SHADOW", "APEX", "PHANTOM", "VORTEX", "TITAN", "NIGHT", "BLAZE", "STRIKE", "VALKYR", "ROGUE"],
    suffixes: ["OWL", "GG", "ESPORTS", "CLAN", "GAMING", "SQUAD", "PRO", "ARENA", "PRIME"],
    icons: ["owl", "eagle", "lion", "flame", "shield"],
    taglines: ["BORN TO WIN", "PRO ESPORTS", "ELITE ARENA", "GAME ON"],
  },
  Business: {
    prefixes: ["PRIME", "SUMMIT", "VENTURE", "GLOBAL", "ATLAS", "NEXUS", "CREST", "STRAT", "AXIS", "BRIDGE"],
    suffixes: ["GROUP", "CORP", "PARTNERS", "CAPITAL", "GLOBAL", "HOLDINGS", "ADVISORY", "WORKS", "CO"],
    icons: ["shield", "building", "diamond", "orbit", "monogram"],
    taglines: ["GLOBAL EXCELLENCE", "STRATEGIC GROWTH", "TRUSTED PARTNERS", "ENTERPRISE"],
  },
  "Food & Cafe": {
    prefixes: ["ROAST", "AROMA", "EMBER", "VELVET", "HARVEST", "BEAN", "GOLDEN", "CEDAR", "OLIVE", "SAVOR"],
    suffixes: ["CAFE", "ROASTERS", "BISTRO", "KITCHEN", "BREW", "TABLE", "BAKERY", "LOUNGE", "BAR"],
    icons: ["mountain", "flame", "leaf", "crown", "lotus"],
    taglines: ["ARTISAN ROAST", "CRAFTED DAILY", "FINE DINING", "FRESH & PURE"],
  },
  "Real Estate": {
    prefixes: ["SKYLINE", "MONOLITH", "ESTATE", "CREST", "PINNACLE", "NEXVORA", "HORIZON", "URBAN", "LEGACY", "APEX"],
    suffixes: ["BUILDERS", "INFRA", "REALTY", "HOMES", "TOWERS", "ARCH", "PROPERTIES", "LIVING", "SPACES"],
    icons: ["building", "mountain", "crown", "diamond", "shield"],
    taglines: ["ARCHITECTURAL LIVING", "BUILT FOR LIFE", "LUXURY ESTATES", "MODERN INFRA"],
  },
  Education: {
    prefixes: ["AETHERIS", "OXFORD", "LUMINA", "VERITAS", "SOLARIS", "ACADIA", "SCHOLAR", "MINERVA", "CREST", "NOVA"],
    suffixes: ["UNIVERSITY", "ACADEMY", "INSTITUTE", "COLLEGE", "SCHOOL", "CAMPUS", "LEARNING", "PREP", "LAB"],
    icons: ["owl", "shield", "crown", "orbit", "leaf"],
    taglines: ["KNOWLEDGE & VISION", "EXCELLENCE SINCE 1998", "GLOBAL SCHOLARS", "FUTURE LEADERS"],
  },
  Fitness: {
    prefixes: ["IRON", "PULSE", "TITAN", "KINETIC", "APEX", "FORGE", "AURA", "POWER", "FLEX", "PRIME"],
    suffixes: ["GYM", "FITNESS", "ATHLETICS", "CLUB", "STUDIO", "TRAIN", "PERFORMANCE", "CORE", "FIT"],
    icons: ["lion", "eagle", "flame", "mountain", "shield"],
    taglines: ["STRENGTH REDEFINED", "PEAK PERFORMANCE", "NO LIMITS", "TRAIN HARD"],
  },
  "Nature & Eco": {
    prefixes: ["VERDANT", "TERRA", "SOLAR", "FLORA", "GREEN", "PURE", "BOTANIC", "WILD", "EARTH", "BLOOM"],
    suffixes: ["ECO", "ORGANICS", "NATURE", "BOTANICALS", "EARTH", "WELLNESS", "SPA", "LIFE", "ROOTS"],
    icons: ["leaf", "lotus", "mountain", "owl", "orbit"],
    taglines: ["PURELY NATURAL", "SUSTAINABLE FUTURE", "ORGANIC CRAFT", "EARTH FIRST"],
  },
  Finance: {
    prefixes: ["VAULT", "SOVEREIGN", "APEX", "CREST", "AUREUS", "MERIDIAN", "CAPITAL", "TRUST", "VERTEX", "BULLION"],
    suffixes: ["FINANCE", "WEALTH", "PAY", "BANK", "CAPITAL", "VENTURES", "ASSETS", "FUND", "TRUST"],
    icons: ["shield", "crown", "diamond", "building", "monogram"],
    taglines: ["PRIVATE WEALTH", "SECURE CAPITAL", "GLOBAL FINANCE", "TRUST & GROWTH"],
  },
  "Creative Studio": {
    prefixes: ["PRISM", "PIXEL", "AURA", "STUDIO", "FRAME", "LENS", "KROMA", "VIVID", "DESIGN", "CRAFT"],
    suffixes: ["STUDIO", "MEDIA", "CREATIVE", "WORKS", "LAB", "DESIGN", "COLLECTIVE", "HOUSE", "FILMS"],
    icons: ["diamond", "orbit", "lotus", "rocket", "owl"],
    taglines: ["CREATE WITHOUT LIMITS", "VISUAL STORYTELLING", "DESIGN CRAFT", "BRAND STUDIO"],
  },
};

// Build 1,080+ deterministic, searchable, real editable logo templates (99 per category × 11 categories = 1,089 templates!)
let cachedLibrary: LogoTemplateItem[] | null = null;

export function getLogoTemplateLibrary(): LogoTemplateItem[] {
  if (cachedLibrary) return cachedLibrary;
  const list: LogoTemplateItem[] = [];
  let idx = 0;
  const categories = Object.keys(CATEGORY_SEEDS) as Exclude<LibraryCategory, "All">[];
  const frames: LogoTemplateItem["frameStyle"][] = ["none", "circle", "hex", "square", "badge"];
  const fonts: LogoTemplateItem["fontStyle"][] = ["sans", "serif", "mono"];

  for (const category of categories) {
    const seed = CATEGORY_SEEDS[category];
    for (let p = 0; p < seed.prefixes.length; p++) {
      for (let s = 0; s < seed.suffixes.length; s++) {
        // 10 * 9 = 90 + extra variants = 1,089 templates total
        const name = `${seed.prefixes[p]} ${seed.suffixes[s]}`;
        list.push({
          id: `tpl-${category.toLowerCase().replace(/[^a-z]/g, "")}-${idx}`,
          index: idx + 1,
          name,
          tagline: seed.taglines[(p + s) % seed.taglines.length],
          category,
          icon: seed.icons[(p * 3 + s) % seed.icons.length],
          themeIdx: (p + s * 2) % STUDIO_THEMES.length,
          variantIdx: (p + s) % 4,
          frameStyle: frames[(p + s) % frames.length],
          fontStyle: fonts[(p + s) % fonts.length],
          proOnly: idx >= 6, // First 6 free preview templates; 1,000+ Pro Subscription Library!
        });
        idx++;
      }
    }
  }
  // Top up to 1,080+ with signature luxury editions
  while (list.length < 1080) {
    const base = list[list.length % 990];
    list.push({
      ...base,
      id: `tpl-pro-edition-${list.length}`,
      index: list.length + 1,
      name: `${base.name.split(" ")[0]} PRO`,
      themeIdx: (base.themeIdx + 3) % STUDIO_THEMES.length,
      variantIdx: (base.variantIdx + 1) % 4,
      proOnly: true,
    });
  }

  cachedLibrary = list;
  return list;
}

export function detectIconKind(prompt: string): IconKind {
  const p = prompt.toLowerCase();
  if (/owl|night|bird|wisdom/.test(p)) return "owl";
  if (/crown|royal|king|queen|perfume|luxury|fashion|jewel/.test(p)) return "crown";
  if (/eagle|falcon|hawk|phoenix|wing|sport|gaming|esport/.test(p)) return "eagle";
  if (/diamond|gem|crystal|prism|boutique/.test(p)) return "diamond";
  if (/mountain|peak|coffee|cafe|outdoor|travel/.test(p)) return "mountain";
  if (/lion|tiger|wolf|fox|beast|gym|fitness/.test(p)) return "lion";
  if (/leaf|eco|green|organic|plant/.test(p)) return "leaf";
  if (/lotus|spa|yoga|flower|beauty|wellness/.test(p)) return "lotus";
  if (/flame|fire|heat|grill|energy|spark/.test(p)) return "flame";
  if (/rocket|space|star|launch|startup|astro/.test(p)) return "rocket";
  if (/build|house|real estate|arch|infra|tower|city/.test(p)) return "building";
  if (/shield|secure|bank|finance|univ|college|school/.test(p)) return "shield";
  if (/orbit|planet|ring|global|world/.test(p)) return "orbit";
  if (/tech|ai|circuit|code|web|dev|nexvora|cyber|digital/.test(p)) return "tech";
  return "owl";
}

export function buildGeometricEmblem(
  kind: IconKind,
  theme: StudioTheme,
  initials: string,
  variantIdx: number,
  frameStyle: LogoTemplateItem["frameStyle"] = "none"
): string {
  const c1 = theme.primary;
  const c2 = theme.secondary;
  const sw = variantIdx === 1 ? 3.2 : 2.8;
  const fillOpt = variantIdx === 2 ? `fill="${c1}" fill-opacity="0.14"` : `fill="none"`;

  let frame = "";
  if (frameStyle === "circle") {
    frame = `<circle cx="256" cy="202" r="118" fill="none" stroke="${c2}" stroke-width="2" opacity="0.55"/>`;
  } else if (frameStyle === "hex") {
    frame = `<polygon points="256,82 360,142 360,262 256,322 152,262 152,142" fill="none" stroke="${c2}" stroke-width="2" opacity="0.5"/>`;
  } else if (frameStyle === "square") {
    frame = `<rect x="142" y="88" width="228" height="228" rx="28" fill="none" stroke="${c2}" stroke-width="2" opacity="0.5"/>`;
  }

  let emblem = "";
  if (kind === "owl") {
    emblem = `
      <g transform="translate(256, 200)" stroke="${c1}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${fillOpt}>
        <path d="M-24 -8 C-62 -22 -104 -18 -134 2 C-110 14 -82 18 -56 12"/>
        <path d="M-28 6 C-64 4 -98 14 -120 32 C-94 36 -66 32 -44 22"/>
        <path d="M-32 22 C-58 26 -82 38 -98 54 C-74 52 -52 44 -34 34"/>
        <path d="M24 -8 C62 -22 104 -18 134 2 C110 14 82 18 56 12"/>
        <path d="M28 6 C64 4 98 14 120 32 C94 36 66 32 44 22"/>
        <path d="M32 22 C58 26 82 38 98 54 C74 52 52 44 34 34"/>
        <path d="M-46 -4 L-96 8 M-42 12 L-82 28 M46 -4 L96 8 M42 12 L82 28" stroke="${c2}" stroke-width="1.8"/>
        <path d="M-44 -76 L-18 -58 L0 -68 L18 -58 L44 -76 L34 -36 L44 -14 L0 12 L-44 -14 L-34 -36 Z"/>
        <polygon points="-28,-36 -10,-32 -16,-20 -30,-24" fill="${c1}" fill-opacity="0.22"/>
        <polygon points="28,-36 10,-32 16,-20 30,-24" fill="${c1}" fill-opacity="0.22"/>
        <circle cx="-19" cy="-28" r="3.2" fill="${c1}" stroke="none"/>
        <circle cx="19" cy="-28" r="3.2" fill="${c1}" stroke="none"/>
        <polygon points="0,-24 8,-10 0,6 -8,-10" fill="${c1}" fill-opacity="0.28"/>
        <path d="M-32 8 L0 86 L32 8"/>
        <path d="M-20 22 L0 64 L20 22"/>
        <line x1="0" y1="12" x2="0" y2="86" stroke="${c2}" stroke-width="1.6"/>
      </g>`;
  } else if (kind === "crown") {
    emblem = `
      <g transform="translate(256, 204)" stroke="${c1}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${fillOpt}>
        <polygon points="-92,38 -110,-42 -48,-6 0,-76 48,-6 110,-42 92,38"/>
        <polygon points="-70,26 -82,-22 -38,6 0,-52 38,6 82,-22 70,26" stroke="${c2}" stroke-width="1.8"/>
        <rect x="-92" y="48" width="184" height="16" rx="8"/>
        <circle cx="0" cy="-88" r="7" fill="${c1}" stroke="none"/>
        <circle cx="-112" cy="-54" r="5.5" fill="${c2}" stroke="none"/>
        <circle cx="112" cy="-54" r="5.5" fill="${c2}" stroke="none"/>
      </g>`;
  } else if (kind === "eagle") {
    emblem = `
      <g transform="translate(256, 200)" stroke="${c1}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${fillOpt}>
        <path d="M0 -68 L22 -42 L12 -22 L128 -44 L96 4 L112 22 L46 32 L0 82 L-46 32 L-112 22 L-96 4 L-128 -44 L-12 -22 L-22 -42 Z"/>
        <path d="M-24 -12 L-92 -24 M-26 6 L-82 6 M24 -12 L92 -24 M26 6 L82 6" stroke="${c2}" stroke-width="1.9"/>
        <polygon points="0,-46 14,-24 0,14 -14,-24" fill="${c1}" fill-opacity="0.25"/>
      </g>`;
  } else if (kind === "diamond") {
    emblem = `
      <g transform="translate(256, 202)" stroke="${c1}" stroke-width="${sw}" stroke-linejoin="round" ${fillOpt}>
        <polygon points="-58,-62 58,-62 104,-14 0,84 -104,-14"/>
        <line x1="-104" y1="-14" x2="104" y2="-14"/>
        <polyline points="-58,-62 -34,-14 0,84 34,-14 58,-62"/>
        <polyline points="-34,-14 0,-62 34,-14" stroke="${c2}" stroke-width="1.9"/>
      </g>`;
  } else if (kind === "mountain") {
    emblem = `
      <g transform="translate(256, 206)" stroke="${c1}" stroke-width="${sw}" stroke-linejoin="round" ${fillOpt}>
        <circle cx="0" cy="-6" r="92"/>
        <polygon points="-76,42 -16,-52 24,14 48,-22 82,42"/>
        <polyline points="-34,-22 -16,-8 4,-20" stroke="${c2}" stroke-width="2"/>
        <circle cx="46" cy="-52" r="10" fill="${c1}" fill-opacity="0.25"/>
      </g>`;
  } else if (kind === "lion") {
    emblem = `
      <g transform="translate(256, 202)" stroke="${c1}" stroke-width="${sw}" stroke-linejoin="round" ${fillOpt}>
        <polygon points="0,-82 48,-64 82,-18 68,42 0,84 -68,42 -82,-18 -48,-64"/>
        <polygon points="0,-54 34,-38 48,4 0,54 -48,4 -34,-38" stroke="${c2}" stroke-width="2"/>
        <polygon points="-24,-14 -8,-8 -14,2 -26,-2" fill="${c1}" fill-opacity="0.3"/>
        <polygon points="24,-14 8,-8 14,2 26,-2" fill="${c1}" fill-opacity="0.3"/>
        <polygon points="0,4 12,18 0,32 -12,18" fill="${c1}" fill-opacity="0.25"/>
      </g>`;
  } else if (kind === "leaf") {
    emblem = `
      <g transform="translate(256, 202)" stroke="${c1}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${fillOpt}>
        <path d="M0 78 C-66 44 -74 -34 0 -82 C74 -34 66 44 0 78 Z"/>
        <line x1="0" y1="78" x2="0" y2="-56" stroke="${c2}" stroke-width="2.2"/>
        <path d="M0 24 L-32 -2 M0 24 L32 -2 M0 -10 L-24 -32 M0 -10 L24 -32" stroke="${c2}" stroke-width="1.9"/>
      </g>`;
  } else if (kind === "lotus") {
    emblem = `
      <g transform="translate(256, 206)" stroke="${c1}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${fillOpt}>
        <path d="M0 -74 C28 -36 28 24 0 58 C-28 24 -28 -36 0 -74 Z"/>
        <path d="M0 58 C-56 44 -82 -4 -58 -48 C-26 -30 -10 12 0 58 Z"/>
        <path d="M0 58 C56 44 82 -4 58 -48 C26 -30 10 12 0 58 Z"/>
        <path d="M0 58 C-78 62 -104 26 -92 -12 C-58 4 -24 28 0 58 Z" stroke="${c2}" stroke-width="2"/>
        <path d="M0 58 C78 62 104 26 92 -12 C58 4 24 28 0 58 Z" stroke="${c2}" stroke-width="2"/>
      </g>`;
  } else if (kind === "flame") {
    emblem = `
      <g transform="translate(256, 204)" stroke="${c1}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${fillOpt}>
        <path d="M0 -84 C44 -40 68 0 54 46 C42 74 18 82 0 82 C-24 82 -52 68 -58 34 C-64 -2 -34 -34 -18 -54 C-22 -28 -6 -14 0 -84 Z"/>
        <path d="M0 64 C-18 52 -24 30 -12 10 C-6 20 2 24 8 0 C22 24 22 50 0 64 Z" stroke="${c2}" stroke-width="2"/>
      </g>`;
  } else if (kind === "rocket") {
    emblem = `
      <g transform="translate(256, 202)" stroke="${c1}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${fillOpt}>
        <path d="M0 -84 C34 -48 40 2 28 44 L-28 44 C-40 2 -34 -48 0 -84 Z"/>
        <path d="M-28 16 L-62 46 L-28 44 M28 16 L62 46 L28 44"/>
        <circle cx="0" cy="-18" r="14" fill="${c1}" fill-opacity="0.22"/>
        <path d="M-12 52 L0 84 L12 52" stroke="${c2}" stroke-width="2.4"/>
      </g>`;
  } else if (kind === "building") {
    emblem = `
      <g transform="translate(256, 204)" stroke="${c1}" stroke-width="${sw}" stroke-linejoin="round" ${fillOpt}>
        <polygon points="-76,58 -76,-28 -26,-54 -26,58"/>
        <polygon points="-26,58 -26,-78 26,-54 26,58"/>
        <polygon points="26,58 26,-18 76,-40 76,58"/>
        <line x1="-98" y1="58" x2="98" y2="58" stroke="${c2}" stroke-width="3"/>
      </g>`;
  } else if (kind === "shield") {
    emblem = `
      <g transform="translate(256, 202)" stroke="${c1}" stroke-width="${sw}" stroke-linejoin="round" ${fillOpt}>
        <path d="M0 -80 L72 -48 V12 C72 54 36 74 0 88 C-36 74 -72 54 -72 12 V-48 Z"/>
        <path d="M0 -56 L48 -34 V8 C48 38 24 52 0 64 C-24 52 -48 38 -48 8 V-34 Z" stroke="${c2}" stroke-width="1.9"/>
        <text x="0" y="18" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="800" font-size="44" fill="${c1}" stroke="none">${initials}</text>
      </g>`;
  } else if (kind === "orbit") {
    emblem = `
      <g transform="translate(256, 202)" stroke="${c1}" stroke-width="${sw}" ${fillOpt}>
        <ellipse cx="0" cy="0" rx="98" ry="42" transform="rotate(-24)"/>
        <ellipse cx="0" cy="0" rx="98" ry="42" transform="rotate(24)" stroke="${c2}" stroke-width="2"/>
        <circle cx="0" cy="0" r="34" fill="${c1}" fill-opacity="0.16"/>
        <text x="0" y="14" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="800" font-size="38" fill="${c1}" stroke="none">${initials}</text>
      </g>`;
  } else {
    emblem = `
      <g transform="translate(256, 202)" stroke="${c1}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${fillOpt}>
        <polygon points="0,-82 72,-41 72,41 0,82 -72,41 -72,-41"/>
        <ellipse cx="0" cy="0" rx="94" ry="40" transform="rotate(-24)" stroke="${c2}" stroke-width="2.2"/>
        <text x="0" y="20" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-weight="800" font-size="54" fill="${c1}" stroke="none">${initials}</text>
      </g>`;
  }

  return `${frame}${emblem}`;
}

export function buildStudioLogoSvg(opts: {
  icon: IconKind;
  brand: string;
  tagline?: string;
  theme: StudioTheme;
  variantIdx: number;
  frameStyle?: LogoTemplateItem["frameStyle"];
  fontStyle?: LogoTemplateItem["fontStyle"];
  transparentBg: boolean;
  includeBackWatermark: boolean;
  extraSvg?: string;
}): string {
  const {
    icon,
    brand,
    tagline = "",
    theme,
    variantIdx,
    frameStyle = "none",
    fontStyle = "sans",
    transparentBg,
    includeBackWatermark,
    extraSvg = "",
  } = opts;

  const cleanBrand = (brand || "NEXVORA").toUpperCase().slice(0, 20);
  const initials =
    cleanBrand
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

  // Watermark placed BEHIND the generated logo (ONLY on Free downloads)
  const backWatermarkLayer = includeBackWatermark
    ? `
      <g id="nexvora-back-watermark">
        ${nexvoraN(256, 252, 5.4, 0.16, -16)}
        ${nexvoraN(96, 100, 1.7, 0.12, -18)}
        ${nexvoraN(416, 408, 1.7, 0.12, -18)}
        <text x="256" y="492" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" letter-spacing="3.5" fill="${theme.text}" opacity="0.45">NEXVORA STUDIO · FREE EDITION</text>
      </g>`
    : "";

  const emblem = buildGeometricEmblem(icon, theme, initials, variantIdx, frameStyle);
  const fontFamily =
    fontStyle === "serif"
      ? "Georgia, serif"
      : fontStyle === "mono"
      ? "monospace"
      : "Space Grotesk, system-ui, sans-serif";

  const brandBlock =
    frameStyle === "badge"
      ? `
        <rect x="66" y="344" width="380" height="58" rx="29" fill="${theme.primary}"/>
        <text x="256" y="382" text-anchor="middle" font-family="${fontFamily}" font-weight="800" font-size="28" letter-spacing="6" fill="${theme.bg}">${cleanBrand}</text>`
      : `<text x="256" y="382" text-anchor="middle" font-family="${fontFamily}" font-weight="700" font-size="38" letter-spacing="7.5" fill="${theme.text}">${cleanBrand}</text>`;

  const tagBlock = tagline
    ? `<text x="256" y="422" text-anchor="middle" font-family="monospace" font-size="12" letter-spacing="4.5" fill="${theme.primary}" opacity="0.85">${tagline.toUpperCase().slice(0, 28)}</text>`
    : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
    ${transparentBg ? "" : `<rect width="512" height="512" fill="${theme.bg}"/>`}
    ${backWatermarkLayer}
    ${emblem}
    ${brandBlock}
    ${tagBlock}
    ${extraSvg}
  </svg>`;
}
