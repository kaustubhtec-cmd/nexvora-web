import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Anti-spam rate limiter: max 25 voice generations per IP per 10 minutes
const voiceRateMap = new Map<string, { count: number; resetAt: number }>();

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Cache-Control": "no-store",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const now = Date.now();
    const entry = voiceRateMap.get(ip);
    if (entry && entry.resetAt > now && entry.count >= 25) {
      return NextResponse.json(
        { error: "Voice rate limit exceeded. Please wait a moment." },
        { status: 429, headers: CORS_HEADERS }
      );
    }

    const { text } = await req.json();

    if (typeof text !== "string" || !text.trim() || text.length > 2000) {
      return NextResponse.json(
        { error: "Invalid text" },
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const apiKey = process.env.ELEVENLABS_API_KEY;
    // Default to ElevenLabs realistic female voice ("Bella" / "Rachel") if ELEVENLABS_VOICE_ID isn't set
    const voiceId = process.env.ELEVENLABS_VOICE_ID || "EXAVITQu4vr4xnSDxMaL";

    if (!apiKey) {
      return NextResponse.json(
        { error: "Voice service is not configured" },
        { status: 503, headers: CORS_HEADERS }
      );
    }

    if (!entry || entry.resetAt <= now) {
      voiceRateMap.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    } else {
      entry.count += 1;
      voiceRateMap.set(ip, entry);
    }

    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(
        voiceId
      )}`,
      {
        method: "POST",
        headers: {
          "xi-api-key": apiKey,
          "Content-Type": "application/json",
          Accept: "audio/mpeg",
        },
        body: JSON.stringify({
          text: text
            .trim()
            .replace(/NEXVORA\.WEB/gi, "Nex-vora Web")
            .replace(/NEXVORA\s+AI/gi, "Nex-vora A I")
            .replace(/\bNEXVORA\b/gi, "Nex-vora"),
          model_id: "eleven_multilingual_v2",
          voice_settings: {
            stability: 0.62,
            similarity_boost: 0.8,
            style: 0.12,
            use_speaker_boost: true,
          },
        }),
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "Voice generation failed" },
        { status: response.status, headers: CORS_HEADERS }
      );
    }

    const audio = await response.arrayBuffer();

    return new NextResponse(audio, {
      headers: {
        ...CORS_HEADERS,
        "Content-Type": "audio/mpeg",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500, headers: CORS_HEADERS }
    );
  }
}
