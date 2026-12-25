import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CONCEPT_VARIATIONS = [
  {
    label: "Concept 01 · Geometric Icon",
    suffix: "clean minimalist geometric vector logo mark, centered on dark navy background, crisp flat vector, Dribbble award winning, no clutter",
  },
  {
    label: "Concept 02 · Luxury Metallic",
    suffix: "luxury metallic gold and platinum emblem logo, sleek symmetrical vector design, dark obsidian background, high contrast brand identity",
  },
  {
    label: "Concept 03 · Futuristic 3D",
    suffix: "modern futuristic 3D glossy emblem logo, electric blue and silver accents, centered studio lighting, dark background, professional brand mark",
  },
  {
    label: "Concept 04 · Monogram Crest",
    suffix: "timeless luxury crest monogram logo, fine geometric line art, balanced typography composition, minimal dark background, vector style",
  },
];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const prompt = String(body?.prompt || "").trim().slice(0, 300);
    const style = String(body?.style || "Luxury").trim().slice(0, 40);
    const brand = String(body?.brand || "NEXVORA").trim().slice(0, 30);

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    const baseSeed = Math.floor(Date.now() % 100000);

    // Build 4 real AI image generation URLs using Pollinations Flux model (free, no key exposed)
    // Each image is fetched through our server proxy or directly with CORS-safe canvas fallback
    const concepts = CONCEPT_VARIATIONS.map((v, idx) => {
      const fullPrompt = `${style} brand logo for "${brand}", ${prompt}, ${v.suffix}`;
      const seed = baseSeed + idx * 137;
      const aiImageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(
        fullPrompt
      )}?width=768&height=768&seed=${seed}&nologo=true&model=flux`;

      return {
        id: `ai-${seed}`,
        label: v.label,
        seed,
        aiImageUrl,
        variantIdx: idx,
      };
    });

    return NextResponse.json({
      ok: true,
      brand,
      style,
      concepts,
    });
  } catch (err) {
    console.error("AI Logo generation error:", err);
    return NextResponse.json(
      { error: "Failed to prepare AI logo concepts" },
      { status: 500 }
    );
  }
}
