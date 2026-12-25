export interface ManifestCategory {
  slug: string;
  name: string;
  count: number;
}

export interface ManifestTemplate {
  id: string;
  name: string;
  category: string;
  category_slug: string;
  style: string;
  format: string;
  editable: boolean;
  file: string;
  preview_background: string;
  brand_text_placeholder: string;
}

export interface LogoLibraryManifest {
  library_name: string;
  version: string;
  total_templates: number;
  format: string;
  categories: ManifestCategory[];
  templates: ManifestTemplate[];
}

export interface SvgEditState {
  brandText: string;
  subText: string;
  bgColor: string; // "" = keep original
  primaryColor: string; // "" = keep original
  textColor: string; // "" = keep original
  fontFamily: string; // "" = keep original
  offsetX: number;
  offsetY: number;
  scale: number;
  rotation: number;
  transparentBg: boolean;
  includeBackWatermark: boolean;
  extraElementsSvg?: string;
}

export const LIBRARY_BASE_URL = "/logo-library/nexvora_logo_library";

/**
 * Edits any of the 1,000 supplied SVG templates live in the browser:
 * - Replaces "YOUR BRAND" with user's custom brand name
 * - Edits subtitle text, colors, background, typography, position (X/Y), scale, and rotation
 * - Injects NEXVORA N Logo watermark BEHIND #logo-artwork ONLY when includeBackWatermark=true (Free download)
 */
export function applyEditsToTemplateSvg(rawSvg: string, edits: SvgEditState): string {
  if (!rawSvg) return "";

  let svg = rawSvg.trim();

  // Ensure responsive sizing so SVG always fits cleanly inside any preview container
  svg = svg.replace(
    /<svg([^>]*)>/i,
    (_m, attrs: string) => {
      const cleaned = attrs
        .replace(/\swidth="[^"]*"/gi, "")
        .replace(/\sheight="[^"]*"/gi, "");
      return `<svg${cleaned} width="100%" height="100%" preserveAspectRatio="xMidYMid meet">`;
    }
  );

  // 1. Background rect (#background)
  if (edits.transparentBg) {
    svg = svg.replace(/<rect[^>]*id="background"[^>]*\/>/i, "");
  } else if (edits.bgColor) {
    svg = svg.replace(
      /(<rect[^>]*id="background"[^>]*fill=")[^"]*(")/i,
      `$1${edits.bgColor}$2`
    );
  }

  // 2. Replace YOUR BRAND placeholder text
  const safeBrand = (edits.brandText || "YOUR BRAND")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  svg = svg.replace(/YOUR BRAND/g, safeBrand);

  // 3. Replace secondary subtitle text (second <text> element if subText provided)
  if (edits.subText.trim()) {
    const safeSub = edits.subText
      .trim()
      .toUpperCase()
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    let textCount = 0;
    svg = svg.replace(/(<text[^>]*>)([^<]*)(<\/text>)/gi, (full, open, inner, close) => {
      textCount++;
      if (textCount === 2) {
        return `${open}${safeSub}${close}`;
      }
      return full;
    });
  }

  // 4. Font family override
  if (edits.fontFamily) {
    svg = svg.replace(/font-family="[^"]*"/gi, `font-family="${edits.fontFamily}"`);
  }

  // 5. Text color override
  if (edits.textColor) {
    svg = svg.replace(/(<text[^>]*fill=")[^"]*(")/gi, `$1${edits.textColor}$2`);
  }

  // 6. Primary artwork stroke/fill color override (inside #logo-artwork, excluding <text>)
  if (edits.primaryColor) {
    const parts = svg.split(/(<text[\s\S]*?<\/text>)/gi);
    svg = parts
      .map((chunk, i) => {
        if (i % 2 === 1) return chunk; // skip <text> nodes
        return chunk
          .replace(/(stroke=")(?!none)[^"]*(")/gi, `$1${edits.primaryColor}$2`)
          .replace(/(<circle[^>]*fill=")(?!none)[^"]*(")/gi, `$1${edits.primaryColor}$2`);
      })
      .join("");
  }

  // 7. Position (X/Y), Scale, and Rotation on <g id="logo-artwork">
  const hasTransform =
    edits.offsetX !== 0 ||
    edits.offsetY !== 0 ||
    edits.scale !== 1 ||
    edits.rotation !== 0;

  if (hasTransform) {
    const tf = `translate(${edits.offsetX}, ${edits.offsetY}) rotate(${edits.rotation}) scale(${edits.scale})`;
    svg = svg.replace(
      /<g id="logo-artwork">/i,
      `<g id="logo-artwork" transform="${tf}">`
    );
  }

  // 8. Back-layer NEXVORA N Logo watermark (inserted BEFORE #logo-artwork so it sits BEHIND the logo!)
  if (edits.includeBackWatermark) {
    const wmColor = edits.bgColor === "#FFFFFF" || edits.bgColor === "#F8FAFC" ? "#0F172A" : "#FFFFFF";
    const backWatermark = `
      <g id="nexvora-back-watermark" opacity="0.16">
        <g transform="translate(0, -4) rotate(-16) scale(3.2) translate(-24, -24)">
          <ellipse cx="24" cy="24" rx="19" ry="10.5" transform="rotate(-24 24 24)" fill="none" stroke="${wmColor}" stroke-width="1.8"/>
          <path d="M14 33V15L29.5 33V15" fill="none" stroke="${wmColor}" stroke-width="3.6" stroke-linecap="square"/>
          <path d="M16.5 17.5L27 29.8" fill="none" stroke="#38BDF8" stroke-width="1.9" stroke-linecap="round"/>
          <path d="M39 7L40.2 10.8L44 12L40.2 13.2L39 17L37.8 13.2L34 12L37.8 10.8L39 7Z" fill="#38BDF8"/>
        </g>
        <text x="0" y="112" text-anchor="middle" font-family="monospace" font-size="6.5" letter-spacing="2" fill="${wmColor}" opacity="0.7">NEXVORA STUDIO · FREE</text>
      </g>`;
    svg = svg.replace(/<g id="logo-artwork"/i, `${backWatermark}<g id="logo-artwork"`);
  }

  // 9. Extra user-added vector shapes
  if (edits.extraElementsSvg) {
    svg = svg.replace(/<\/svg>/i, `${edits.extraElementsSvg}</svg>`);
  }

  return svg;
}
