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

const COUNTRY_NAMES: Record<string, string> = {
  IN: "India",
  US: "United States",
  GB: "United Kingdom",
  CA: "Canada",
  AU: "Australia",
  AE: "United Arab Emirates",
  SG: "Singapore",
  DE: "Germany",
  FR: "France",
  JP: "Japan",
  BR: "Brazil",
  PK: "Pakistan",
  BD: "Bangladesh",
  NP: "Nepal",
  LK: "Sri Lanka",
};

function decodeHeaderVal(val: string | null): string {
  if (!val) return "";
  try {
    return decodeURIComponent(val).trim();
  } catch {
    return val.trim();
  }
}

function handleTimeAndLocation(
  message: string,
  lang: NexvoraLang,
  req: NextRequest,
  clientTime?: string,
  clientDate?: string,
  clientTimezone?: string
): string | null {
  const q = message.toLowerCase();
  const asksTime =
    /\b(time|clock|what time|current time|today'?s? date|what date|what day|samay|waqt|kitna baja|aaj ki tarikh|तारीख|समय|कितना बजा)\b/i.test(
      q
    );
  const asksLocation =
    /\b(location|where am i|my city|my country|which country|which city|which place|my place|mera desh|mera shahar|लोकेशन|शहर|देश|कहाँ हूँ)\b/i.test(
      q
    );

  if (!asksTime && !asksLocation) return null;

  const tz =
    clientTimezone ||
    decodeHeaderVal(req.headers.get("x-vercel-ip-timezone")) ||
    "Asia/Kolkata";
  const city = decodeHeaderVal(req.headers.get("x-vercel-ip-city"));
  const region = decodeHeaderVal(req.headers.get("x-vercel-ip-country-region"));
  const countryCode = decodeHeaderVal(req.headers.get("x-vercel-ip-country")).toUpperCase();
  const country = COUNTRY_NAMES[countryCode] || countryCode || "India";

  let formattedTime = clientTime || "";
  let formattedDate = clientDate || "";
  if (!formattedTime || !formattedDate) {
    try {
      const now = new Date();
      formattedTime =
        formattedTime ||
        now.toLocaleTimeString("en-IN", {
          timeZone: tz,
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        });
      formattedDate =
        formattedDate ||
        now.toLocaleDateString("en-IN", {
          timeZone: tz,
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        });
    } catch {
      const now = new Date();
      formattedTime = now.toUTCString();
      formattedDate = now.toDateString();
    }
  }

  const placeParts = [city, region, country].filter(Boolean);
  const placeStr = placeParts.length ? placeParts.join(", ") : country;

  if (asksTime && asksLocation) {
    return lang === "hi"
      ? `अभी समय ${formattedTime} है और आज ${formattedDate} है। आपकी वर्तमान लोकेशन ${placeStr} है।`
      : `The current time is ${formattedTime} on ${formattedDate}. Your detected location is ${placeStr}.`;
  }
  if (asksTime) {
    return lang === "hi"
      ? `अभी समय ${formattedTime} है और आज ${formattedDate} है (${tz})।`
      : `Right now it is ${formattedTime} on ${formattedDate} (${tz}).`;
  }
  return lang === "hi"
    ? `आपकी वर्तमान लोकेशन ${placeStr} है (टाइमज़ोन: ${tz})।`
    : `Your current location is ${placeStr} (Time zone: ${tz}).`;
}

// Strict educational knowledge-only filter (History, GK, Geography, Economics, Science)
const BLOCKED_NON_KNOWLEDGE =
  /\b(hack|crack|password|porn|sex|nsfw|gamble|betting|crypto signal|buy shoes|amazon|flipkart|zomato|swiggy|movie download|torrent|leak|otp|bank account|credit card|girlfriend|boyfriend|gossip|phone number of)\b/i;

const KNOWLEDGE_INTENT =
  /\b(who was|who is|what is|what was|when did|where is|why is|how does|explain|define|tell me about|capital of|history|geography|economics|economy|gdp|inflation|supply and demand|gk|general knowledge|science|physics|chemistry|biology|planet|solar system|universe|earth|continent|ocean|river|mountain|war|empire|independence|constitution|president|prime minister|parliament|currency|inventor|discovered|gravity|photosynthesis|dna|atom|computer|ai|artificial intelligence|इतिहास|भूगोल|अर्थशास्त्र|विज्ञान|राजधानी|क्या है|कौन थे|कौन है|कब हुआ)\b/i;

function extractKnowledgeQuery(raw: string): string {
  return raw
    .replace(
      /^(please\s+)?(tell me about|explain|define|what is|what was|what are|who is|who was|where is|when did|history of|geography of|economics of|meaning of|about)\s+/i,
      ""
    )
    .replace(/\b(in hindi|in english|please|briefly|short)\b/gi, "")
    .replace(/[?!.,]+$/g, "")
    .trim();
}

async function silentKnowledgeLookup(
  message: string,
  lang: NexvoraLang
): Promise<string | null> {
  if (BLOCKED_NON_KNOWLEDGE.test(message)) return null;
  if (!KNOWLEDGE_INTENT.test(message)) return null;

  const topic = extractKnowledgeQuery(message);
  if (!topic || topic.length < 2) return null;

  const wikiHost = lang === "hi" ? "hi.wikipedia.org" : "en.wikipedia.org";
  try {
    // 1. Search Wikipedia silently to get the exact best encyclopedia title
    const searchUrl = `https://${wikiHost}/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
      topic
    )}&srlimit=1&format=json`;
    const sRes = await fetch(searchUrl, {
      headers: { "User-Agent": "NexvoraAI/1.0 (https://nexvora-web.vercel.app)" },
      cache: "no-store",
    });
    if (!sRes.ok) return null;
    const sData = await sRes.json();
    const bestTitle: string | undefined = sData?.query?.search?.[0]?.title;
    if (!bestTitle) return null;

    // 2. Fetch concise clean summary (spoken naturally "in mind" — no links shown)
    const sumUrl = `https://${wikiHost}/api/rest_v1/page/summary/${encodeURIComponent(
      bestTitle
    )}`;
    const sumRes = await fetch(sumUrl, {
      headers: { "User-Agent": "NexvoraAI/1.0 (https://nexvora-web.vercel.app)" },
      cache: "no-store",
    });
    if (!sumRes.ok) return null;
    const sumData = await sumRes.json();
    const extract = String(sumData?.extract || "").trim();
    if (!extract) return null;

    // Keep to 2–3 crisp sentences for natural voice playback
    const sentences = extract.split(/(?<=[.!?।])\s+/).filter(Boolean);
    return sentences.slice(0, 2).join(" ").slice(0, 420);
  } catch {
    return null;
  }
}

async function queryExternalLlm(
  message: string,
  history: { role: string; text: string }[],
  lang: NexvoraLang
): Promise<string | null> {
  const langInstruction =
    lang === "hi"
      ? "[Respond in clear, natural Hindi (Devanagari). You may also answer educational History, GK, Geography, Economics, and Science questions concisely.] "
      : "[Respond in clear, natural English. You may also answer educational History, GK, Geography, Economics, and Science questions concisely.] ";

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
    const lang: NexvoraLang = body.lang === "hi" ? "hi" : "en";
    const siteContext: "nexvora-web" | "portfolio" =
      body.site === "portfolio" ? "portfolio" : "nexvora-web";
    const clientTime = body.clientTime ? String(body.clientTime).slice(0, 40) : undefined;
    const clientDate = body.clientDate ? String(body.clientDate).slice(0, 80) : undefined;
    const clientTimezone = body.clientTimezone
      ? String(body.clientTimezone).slice(0, 60)
      : undefined;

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

    // 1. Live Time, Date & Real Location (City / Region / Country)
    const timeLocReply = handleTimeAndLocation(
      rawMessage,
      lang,
      req,
      clientTime,
      clientDate,
      clientTimezone
    );
    if (timeLocReply) {
      return NextResponse.json(
        {
          reply: timeLocReply,
          mood: "happy",
          actions: [],
          previews: [],
          poweredBy: "live-context",
        },
        { status: 200, headers: CORS_HEADERS }
      );
    }

    // 2. Check Kaustubh / NEXVORA.WEB / Demo Websites / Portfolio knowledge first
    const isBrandOrPersonalQuery =
      /\b(kaustubh|nexvora|crownzair|aurepetalia|kesari|aetheris|builder|portfolio|project|demo|service|price|pricing|budget|hire|contact|email|skill|founder|ceo|owner|website|hi|hello|hey|namaste|how are you|thank|bye|who made you|who are you)\b/i.test(
        rawMessage
      );

    const grounded = generateGroundedNexvoraReply(
      rawMessage,
      lang,
      siteContext
    );

    if (isBrandOrPersonalQuery) {
      const llmReply = await queryExternalLlm(rawMessage, history, lang);
      return NextResponse.json(
        {
          reply: llmReply || grounded.reply,
          mood: grounded.mood,
          actions: grounded.actions || [],
          previews: grounded.previews || [],
          poweredBy: llmReply ? "llm" : "nexvora-knowledge",
        },
        { status: 200, headers: CORS_HEADERS }
      );
    }

    // 3. Educational General Knowledge ONLY (History, GK, Geography, Economics, Science)
    // Silently looked up in the background ("in mind") — never searches non-knowledge topics!
    if (BLOCKED_NON_KNOWLEDGE.test(rawMessage)) {
      return NextResponse.json(
        {
          reply:
            lang === "hi"
              ? "मैं केवल कौस्तुभ, नेक्सवोरा वेब, लाइव समय-लोकेशन और सामान्य ज्ञान (इतिहास, भूगोल, अर्थशास्त्र, विज्ञान और जीके) के सवालों का जवाब देती हूँ।"
              : "I only answer questions about Kaustubh, NEXVORA Web, live time & location, and educational general knowledge (History, Geography, Economics, Science & GK).",
          mood: "idle",
          actions: [],
          previews: [],
          poweredBy: "knowledge-guard",
        },
        { status: 200, headers: CORS_HEADERS }
      );
    }

    const knowledgeFact = await silentKnowledgeLookup(rawMessage, lang);
    if (knowledgeFact) {
      return NextResponse.json(
        {
          reply: knowledgeFact,
          mood: "happy",
          actions: [],
          previews: [],
          poweredBy: "nexvora-mind",
        },
        { status: 200, headers: CORS_HEADERS }
      );
    }

    const llmReply = await queryExternalLlm(rawMessage, history, lang);
    return NextResponse.json(
      {
        reply: llmReply || grounded.reply,
        mood: grounded.mood,
        actions: grounded.actions || [],
        previews: grounded.previews || [],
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
