import { NextRequest, NextResponse } from "next/server";
import {
  generateGroundedNexvoraReply,
  NEXVORA_SYSTEM_PROMPT,
  type NexvoraLang,
} from "@/lib/nexvora-ai-knowledge";

export const dynamic = "force-dynamic";

// Anti-spam rate limiter: max 30 messages per IP per 10 minutes
const aiRateMap = new Map<string, { count: number; resetAt: number }>();

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Cache-Control": "no-store",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

async function queryExternalLlm(
  message: string,
  history: { role: string; text: string }[],
  lang: NexvoraLang
): Promise<string | null> {
  const langInstruction =
    lang === "hi"
      ? "[Respond in clear, natural Hindi (Devanagari)] "
      : lang === "hinglish"
      ? "[Respond in clear, natural Indian Hinglish (Hindi + English mix in Roman script)] "
      : "[Respond in clear, natural English] ";

  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey) {
    try {
      const contents = [
        ...history.slice(-6).map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.text.slice(0, 600) }],
        })),
        {
          role: "user",
          parts: [{ text: `${langInstruction}${message}` }],
        },
      ];
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
          geminiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: NEXVORA_SYSTEM_PROMPT }] },
            contents,
            generationConfig: {
              temperature: 0.4,
              maxOutputTokens: 320,
            },
          }),
        }
      );
      if (res.ok) {
        const data = await res.json();
        const text =
          data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
        if (text) return text;
      }
    } catch (err) {
      console.error("Gemini API fallback notice:", err);
    }
  }

  const openaiKey = process.env.OPENAI_API_KEY;
  if (openaiKey) {
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          temperature: 0.4,
          max_tokens: 300,
          messages: [
            { role: "system", content: NEXVORA_SYSTEM_PROMPT },
            ...history.slice(-6).map((m) => ({
              role: m.role === "assistant" ? "assistant" : "user",
              content: m.text.slice(0, 600),
            })),
            {
              role: "user",
              content: `${langInstruction}${message}`,
            },
          ],
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const text = data?.choices?.[0]?.message?.content?.trim() || "";
        if (text) return text;
      }
    } catch (err) {
      console.error("OpenAI API fallback notice:", err);
    }
  }

  return null;
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const now = Date.now();
    const entry = aiRateMap.get(ip);
    if (entry && entry.resetAt > now && entry.count >= 30) {
      return NextResponse.json(
        {
          error:
            "You've sent many messages quickly. Please wait a couple of minutes and try again.",
        },
        { status: 429, headers: CORS_HEADERS }
      );
    }

    const body = await req.json();
    const rawMessage = String(body.message || "")
      .replace(/[<>]/g, "")
      .trim()
      .slice(0, 800);
    const lang: NexvoraLang =
      body.lang === "hi"
        ? "hi"
        : body.lang === "hinglish"
        ? "hinglish"
        : "en";
    const siteContext: "nexvora-web" | "portfolio" =
      body.site === "portfolio" ? "portfolio" : "nexvora-web";
    const history = Array.isArray(body.history)
      ? body.history
          .slice(-8)
          .map((item: { role?: unknown; text?: unknown }) => ({
            role: item?.role === "assistant" ? "assistant" : "user",
            text: String(item?.text || "").slice(0, 600),
          }))
      : [];

    if (!rawMessage) {
      return NextResponse.json(
        { error: "Please type or speak a question for NEXVORA AI." },
        { status: 400, headers: CORS_HEADERS }
      );
    }

    if (!entry || entry.resetAt <= now) {
      aiRateMap.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    } else {
      entry.count += 1;
      aiRateMap.set(ip, entry);
    }

    // Always compute grounded actions & fallback reply
    const grounded = generateGroundedNexvoraReply(
      rawMessage,
      lang,
      siteContext
    );

    // If a server-side LLM key (GEMINI_API_KEY or OPENAI_API_KEY) is configured,
    // generate an enhanced natural response while keeping verified action buttons
    const llmReply = await queryExternalLlm(rawMessage, history, lang);

    return NextResponse.json(
      {
        reply: llmReply || grounded.reply,
        mood: grounded.mood,
        actions: grounded.actions || [],
        poweredBy: llmReply ? "llm" : "nexvora-knowledge",
      },
      { status: 200, headers: CORS_HEADERS }
    );
  } catch (err) {
    console.error("NEXVORA AI API error:", err);
    return NextResponse.json(
      {
        error: "NEXVORA AI hit a temporary glitch. Please try again in a moment.",
      },
      { status: 500, headers: CORS_HEADERS }
    );
  }
}
