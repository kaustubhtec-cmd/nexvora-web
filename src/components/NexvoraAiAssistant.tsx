"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Mic,
  MicOff,
  Send,
  Volume2,
  VolumeX,
  Square,
  Minus,
  X,
  Sparkles,
  ArrowUpRight,
  Globe,
} from "lucide-react";
import {
  NexvoraRobot3D,
  type RobotActionTrigger,
  type RobotFaceMood,
  type RobotState,
  type RobotTheme,
} from "./NexvoraRobot3D";

interface ActionLink {
  label: string;
  href: string;
  external?: boolean;
}

interface ProjectPreview {
  name: string;
  category: string;
  url: string;
  image: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  actions?: ActionLink[];
  previews?: ProjectPreview[];
}

const WELCOME_EN =
  "Hey! I'm NEXVORA AI. Welcome to NEXVORA Web and Kaustubh's portfolio. I'm here to help you explore his work, skills, projects, and services. What would you like to know?";

const WELCOME_HI =
  "नमस्ते! मैं नेक्सवोरा एआई हूँ — कौस्तुभ के पोर्टफोलियो और नेक्सवोरा वेब की आधिकारिक एआई असिस्टेंट। आप मुझसे उनके प्रोजेक्ट्स, स्किल्स, सेवाओं या नई वेबसाइट बनवाने के बारे में कुछ भी पूछ सकते हैं!";

const QUICK_PROMPTS_EN = [
  "Who is Kaustubh?",
  "Show live websites",
  "What services do you offer?",
  "How can I start a project?",
];

const QUICK_PROMPTS_HI = [
  "कौस्तुभ कौन हैं?",
  "लाइव प्रोजेक्ट्स दिखाओ",
  "वेबसाइट पैकेज प्राइस?",
  "संपर्क कैसे करें?",
];

type LangMode = "en" | "hi";

function cleanSpeechText(raw: string): string {
  return raw
    .replace(/NEXVORA\.WEB/gi, "Nex-vora Web")
    .replace(/NEXVORA\s+AI/gi, "Nex-vora A I")
    .replace(/\bNEXVORA\b/gi, "Nex-vora")
    .replace(/\bCEO\b/g, "C E O")
    .replace(/UI\s*\/\s*UX/gi, "U I and U X")
    .replace(/₹1,00,000/g, "1 lakh rupees")
    .replace(/₹([0-9,]+)/g, "$1 rupees")
    .replace(/[•↗*#`_]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

interface SpeechRecognitionEventLike {
  resultIndex?: number;
  results: {
    length: number;
    [index: number]: {
      isFinal?: boolean;
      [index: number]: { transcript: string };
    };
  };
}

interface SpeechRecognitionErrorEventLike {
  error?: string;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort?: () => void;
  onstart?: (() => void) | null;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: ((e: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
}

export function NexvoraAiAssistant() {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [beamBurst, setBeamBurst] = useState(false);
  const hasGreetedRef = useRef(false);
  const [lang, setLang] = useState<LangMode>("en");
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      if (list.length) voicesRef.current = list;
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);
  const [robotState, setRobotState] = useState<RobotState>("idle");
  const [faceMood, setFaceMood] = useState<RobotFaceMood>("normal");
  const [robotTheme, setRobotTheme] = useState<RobotTheme>("silver");
  const [actionTrigger, setActionTrigger] = useState<RobotActionTrigger | null>(
    null
  );
  const [slapBubble, setSlapBubble] = useState<string | null>(null);
  const [screenCracked, setScreenCracked] = useState(false);
  const [screenShake, setScreenShake] = useState(false);
  const stuntIndexRef = useRef(0);
  const slapIndexRef = useRef(0);
  const slapStreakRef = useRef(0);
  const lastSlapMsRef = useRef(0);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [liveTalk, setLiveTalk] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState("");
  const liveTalkRef = useRef(false);
  const holdModeRef = useRef(false);
  const holdingRef = useRef(false);
  const holdStartMsRef = useRef(0);
  const capturedTranscriptRef = useRef("");
  const alreadySentRef = useRef(false);
  const startListeningRef = useRef<() => void>(() => {});
  const sendMessageRef = useRef<(t: string) => void>(() => {});
  const [micStatus, setMicStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: WELCOME_EN,
      actions: [
        {
          label: "Kaustubh's Portfolio ↗",
          href: "https://kaustubh-portfolio-kappa.vercel.app/",
          external: true,
        },
        {
          label: "Start a Project",
          href: "#contact",
          external: false,
        },
      ],
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlRef = useRef<string | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  useEffect(() => {
    liveTalkRef.current = liveTalk;
  }, [liveTalk]);

  const stopSpeaking = useCallback(() => {
    if (audioRef.current) {
      try {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      } catch {}
      audioRef.current = null;
    }
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setRobotState("idle");
  }, []);

  const playHologramChime = useCallback(() => {
    if (typeof window === "undefined") return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = "sine";
      osc1.frequency.setValueAtTime(340, now);
      osc1.frequency.exponentialRampToValueAtTime(880, now + 0.32);

      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(510, now);
      osc2.frequency.exponentialRampToValueAtTime(1320, now + 0.36);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.08, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.5);
      osc2.stop(now + 0.5);
      setTimeout(() => {
        ctx.close().catch(() => {});
      }, 600);
    } catch {}
  }, []);

  const playEffectSound = useCallback(
    (kind: "slap" | "flip" | "spin" | "dance" | "punch") => {
      if (typeof window === "undefined") return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const now = ctx.currentTime;

        if (kind === "slap") {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(520, now);
          osc.frequency.exponentialRampToValueAtTime(110, now + 0.14);
          osc.frequency.exponentialRampToValueAtTime(320, now + 0.28);
          gain.gain.setValueAtTime(0.18, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.35);
          setTimeout(() => ctx.close().catch(() => {}), 500);
        } else if (kind === "flip") {
          // Futuristic jet-boost whoosh + landing thud
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(240, now);
          osc.frequency.exponentialRampToValueAtTime(1280, now + 0.36);
          osc.frequency.exponentialRampToValueAtTime(180, now + 0.85);
          gain.gain.setValueAtTime(0.01, now);
          gain.gain.linearRampToValueAtTime(0.14, now + 0.22);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.92);
          setTimeout(() => ctx.close().catch(() => {}), 1100);
        } else if (kind === "spin") {
          // Sci-fi tornado vortex sweep
          const osc = ctx.createOscillator();
          const lfo = ctx.createOscillator();
          const lfoGain = ctx.createGain();
          const gain = ctx.createGain();
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(320, now);
          osc.frequency.exponentialRampToValueAtTime(980, now + 0.5);
          osc.frequency.exponentialRampToValueAtTime(280, now + 1.05);
          lfo.frequency.setValueAtTime(18, now);
          lfoGain.gain.setValueAtTime(65, now);
          lfo.connect(lfoGain);
          lfoGain.connect(osc.frequency);
          gain.gain.setValueAtTime(0.07, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);
          osc.connect(gain);
          gain.connect(ctx.destination);
          lfo.start(now);
          osc.start(now);
          lfo.stop(now + 1.12);
          osc.stop(now + 1.12);
          setTimeout(() => ctx.close().catch(() => {}), 1300);
        } else if (kind === "dance") {
          // Upbeat 2.3-second synth-pop electronic dance beat!
          const notes = [523.25, 659.25, 783.99, 659.25, 587.33, 739.99, 880, 783.99, 523.25, 659.25, 783.99, 1046.5];
          const bass = [130.81, 130.81, 146.83, 164.81, 130.81, 196.0];
          notes.forEach((freq, i) => {
            const t0 = now + i * 0.18;
            const o = ctx.createOscillator();
            const g = ctx.createGain();
            o.type = "triangle";
            o.frequency.setValueAtTime(freq, t0);
            g.gain.setValueAtTime(0.001, t0);
            g.gain.linearRampToValueAtTime(0.11, t0 + 0.02);
            g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.16);
            o.connect(g);
            g.connect(ctx.destination);
            o.start(t0);
            o.stop(t0 + 0.17);
          });
          bass.forEach((freq, i) => {
            const t0 = now + i * 0.36;
            const o = ctx.createOscillator();
            const g = ctx.createGain();
            o.type = "sine";
            o.frequency.setValueAtTime(freq, t0);
            o.frequency.exponentialRampToValueAtTime(freq * 0.65, t0 + 0.22);
            g.gain.setValueAtTime(0.18, t0);
            g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.25);
            o.connect(g);
            g.connect(ctx.destination);
            o.start(t0);
            o.stop(t0 + 0.26);
          });
          setTimeout(() => ctx.close().catch(() => {}), 2600);
        } else if (kind === "punch") {
          // Heavy sub-bass punch BOOM + holographic glass crack!
          const boom = ctx.createOscillator();
          const boomGain = ctx.createGain();
          boom.type = "sine";
          boom.frequency.setValueAtTime(160, now + 0.32);
          boom.frequency.exponentialRampToValueAtTime(36, now + 0.68);
          boomGain.gain.setValueAtTime(0.001, now);
          boomGain.gain.setValueAtTime(0.35, now + 0.32);
          boomGain.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
          boom.connect(boomGain);
          boomGain.connect(ctx.destination);
          boom.start(now + 0.31);
          boom.stop(now + 0.74);

          // Crisp high-frequency glass crack burst
          const bufferSize = Math.floor(ctx.sampleRate * 0.24);
          const noiseBuf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
          const data = noiseBuf.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.22));
          }
          const noise = ctx.createBufferSource();
          noise.buffer = noiseBuf;
          const filter = ctx.createBiquadFilter();
          filter.type = "highpass";
          filter.frequency.setValueAtTime(2200, now + 0.33);
          const nGain = ctx.createGain();
          nGain.gain.setValueAtTime(0.24, now + 0.33);
          nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.56);
          noise.connect(filter);
          filter.connect(nGain);
          nGain.connect(ctx.destination);
          noise.start(now + 0.33);
          setTimeout(() => ctx.close().catch(() => {}), 1000);
        }
      } catch {}
    },
    []
  );

  const triggerStunt = (stuntType?: "flip" | "spin" | "dance") => {
    const stunts: ("flip" | "spin" | "dance")[] = ["flip", "spin", "dance"];
    const chosen = stuntType || stunts[stuntIndexRef.current % stunts.length];
    stuntIndexRef.current += 1;
    playEffectSound(chosen);
    setActionTrigger({ type: chosen, id: Date.now() });
    const labels: Record<"flip" | "spin" | "dance", string> = {
      flip: "⚡ 360° Backflip!",
      spin: "🌀 Tornado Spin!",
      dance: "🎵 Holo Dance Party!",
    };
    setSlapBubble(labels[chosen]);
    setTimeout(() => setSlapBubble(null), chosen === "dance" ? 2300 : 1600);
  };

  const handleSlapRobot = (e: React.MouseEvent<HTMLDivElement>) => {
    const now = Date.now();
    if (now - lastSlapMsRef.current < 4500) {
      slapStreakRef.current += 1;
    } else {
      slapStreakRef.current = 1;
    }
    lastSlapMsRef.current = now;

    // 3rd+ consecutive slap -> ANGRY ROBOT PUNCHES THE SCREEN!!
    if (slapStreakRef.current >= 3) {
      slapStreakRef.current = 0;
      setFaceMood("angry");
      playEffectSound("punch");
      setActionTrigger({ type: "punch", id: now });
      setTimeout(() => {
        setScreenShake(true);
        setScreenCracked(true);
        setTimeout(() => setScreenShake(false), 550);
        setTimeout(() => setScreenCracked(false), 2400);
      }, 330);

      const angryLine =
        lang === "hi"
          ? "बस करो! अब बहुत हो गया, नेक्सवोरा एआई से पंगा मत लो!"
          : "That's enough! Don't mess with NEXVORA AI!";
      setSlapBubble(`💢 ${angryLine}`);
      setTimeout(() => setSlapBubble(null), 2600);
      if (voiceEnabled && !isListening) {
        void speakText(angryLine, lang);
      }
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const hitLeft = e.clientX - rect.left < rect.width / 2;
    playEffectSound("slap");
    setActionTrigger({
      type: hitLeft ? "slap-left" : "slap-right",
      id: now,
    });
    const reactionsEn = [
      "Ouch! Hey, watch the titanium!",
      "Whoa! Do that again and I'll punch the screen!",
      "Hey! That tickled my sensors!",
    ];
    const reactionsHi = [
      "अरे! धीरे मारो, मेरे सर्किट हिल गए!",
      "आउच! फिर मारा तो स्क्रीन पर पंच मारूँगी!",
      "हे! मेरा होलोग्राम हिल गया!",
    ];
    const pool = lang === "hi" ? reactionsHi : reactionsEn;
    const line = pool[slapIndexRef.current % pool.length];
    slapIndexRef.current += 1;
    setSlapBubble(`💥 ${line}`);
    setTimeout(() => setSlapBubble(null), 2200);
    if (voiceEnabled && !isListening) {
      void speakText(line, lang);
    }
  };

  const speakText = useCallback(
    async (text: string, targetLang: LangMode) => {
      if (!voiceEnabled || typeof window === "undefined") {
        return;
      }
      const clean = cleanSpeechText(text);
      if (!clean) return;

      stopSpeaking();

      // 1. Try ElevenLabs Neural Voice Pack (/api/nexvora-ai/voice — supports EN / Hindi / Hinglish)
      try {
        const res = await fetch("/api/nexvora-ai/voice", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: clean.slice(0, 1800) }),
        });
        if (res.ok && res.headers.get("content-type")?.includes("audio")) {
          const blob = await res.blob();
          const url = URL.createObjectURL(blob);
          const audio = new Audio(url);
          audioRef.current = audio;
          audioUrlRef.current = url;

          audio.onplay = () => {
            setIsSpeaking(true);
            setRobotState("speaking");
          };
          audio.onended = () => {
            setIsSpeaking(false);
            setRobotState("happy");
            if (audioUrlRef.current === url) {
              URL.revokeObjectURL(url);
              audioUrlRef.current = null;
            }
            audioRef.current = null;
            if (liveTalkRef.current) {
              setTimeout(() => startListeningRef.current(), 420);
            } else {
              setTimeout(() => setRobotState("idle"), 1800);
            }
          };
          audio.onerror = () => {
            setIsSpeaking(false);
            setRobotState("idle");
          };

          await audio.play();
          return;
        }
      } catch {
        // Gracefully fall back to browser neural female voice below
      }

      // 2. Fallback: Realistic Female Browser Neural Voice (Never drops in Hindi or English!)
      if (!("speechSynthesis" in window)) return;
      try {
        window.speechSynthesis.cancel();
        // 60ms delay prevents Chrome/Edge bug where speak() right after cancel() silently drops Hindi
        await new Promise((r) => setTimeout(r, 60));

        const utter = new SpeechSynthesisUtterance(clean);
        utter.lang = targetLang === "hi" ? "hi-IN" : "en-IN";
        utter.rate = targetLang === "hi" ? 0.96 : 0.99;
        utter.pitch = targetLang === "hi" ? 1.06 : 1.08;

        const pickFemaleVoice = (voices: SpeechSynthesisVoice[]) => {
          const priorityPatterns =
            targetLang === "hi"
              ? [/swara.*natural/i, /swara/i, /google.*हिन्दी/i, /google.*hindi/i, /lekha/i, /kalpana/i, /heera/i, /neerja/i, /female/i]
              : [
                  /aria.*natural/i,
                  /jenny.*natural/i,
                  /neerja.*natural/i,
                  /sonia.*natural/i,
                  /google uk english female/i,
                  /google us english/i,
                  /samantha/i,
                  /zira/i,
                  /heera/i,
                  /victoria/i,
                  /karen/i,
                  /female/i,
                ];
          for (const pat of priorityPatterns) {
            const match = voices.find((v) => pat.test(v.name));
            if (match) return match;
          }
          if (targetLang === "hi") {
            return (
              voices.find((v) => v.lang.toLowerCase().startsWith("hi")) ||
              voices.find((v) => v.lang.toLowerCase() === "en-in") ||
              voices[0]
            );
          }
          return voices.find((v) => v.lang.toLowerCase().startsWith("en")) || voices[0];
        };

        const voices = voicesRef.current.length
          ? voicesRef.current
          : window.speechSynthesis.getVoices();
        const preferred = pickFemaleVoice(voices);
        if (preferred) utter.voice = preferred;

        // Keep strong ref so Chrome GC never drops the utterance mid-sentence
        utteranceRef.current = utter;

        utter.onstart = () => {
          setIsSpeaking(true);
          setRobotState("speaking");
        };
        utter.onend = () => {
          utteranceRef.current = null;
          setIsSpeaking(false);
          setRobotState("happy");
          if (liveTalkRef.current) {
            setTimeout(() => startListeningRef.current(), 420);
          } else {
            setTimeout(() => setRobotState("idle"), 1800);
          }
        };
        utter.onerror = () => {
          utteranceRef.current = null;
          setIsSpeaking(false);
          setRobotState("idle");
        };
        window.speechSynthesis.speak(utter);
      } catch {
        setIsSpeaking(false);
      }
    },
    [stopSpeaking, voiceEnabled]
  );

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
    };
  }, []);

  const sendMessage = useCallback(
    async (textToSend: string) => {
      const trimmed = textToSend.trim();
      if (!trimmed || loading) return;

      stopSpeaking();
      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        role: "user",
        text: trimmed,
      };
      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setLoading(true);
      setRobotState("thinking");

      try {
        const res = await fetch("/api/nexvora-ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: trimmed,
            lang,
            site: "nexvora-web",
            history: messages.slice(-6).map((m) => ({
              role: m.role,
              text: m.text,
            })),
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Unable to reach NEXVORA AI.");
        }
        const replyText = String(data.reply || "");
        const botMsg: ChatMessage = {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: replyText,
          actions: Array.isArray(data.actions) ? data.actions : [],
          previews: Array.isArray(data.previews) ? data.previews : [],
        };
        setMessages((prev) => [...prev, botMsg]);
        setRobotState(data.mood === "happy" ? "happy" : "idle");

        if (voiceEnabled && replyText) {
          speakText(replyText, lang);
        } else {
          setTimeout(() => setRobotState("idle"), 2000);
        }
      } catch (err) {
        const errText =
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again.";
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: "assistant",
            text: errText,
          },
        ]);
        setRobotState("error");
        setTimeout(() => setRobotState("idle"), 2600);
      } finally {
        setLoading(false);
      }
    },
    [lang, loading, messages, speakText, stopSpeaking, voiceEnabled]
  );

  sendMessageRef.current = (txt: string) => {
    void sendMessage(txt);
  };

  const startVoiceRecording = (isHoldToTalk: boolean) => {
    if (isListening) return;
    if (typeof window === "undefined") return;
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const Rec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!Rec) {
      setMicStatus("Use Chrome or Edge for Microphone");
      setMessages((prev) => [
        ...prev,
        {
          id: `v-${Date.now()}`,
          role: "assistant",
          text:
            lang === "hi"
              ? "माइक्रोफ़ोन के लिए कृपया Google Chrome या Microsoft Edge का उपयोग करें।"
              : "Microphone voice input requires Google Chrome or Microsoft Edge (HTTPS). Please open in Chrome/Edge or type below.",
        },
      ]);
      return;
    }

    stopSpeaking();
    setMicStatus(null);
    holdModeRef.current = isHoldToTalk;
    holdingRef.current = isHoldToTalk;
    holdStartMsRef.current = Date.now();
    capturedTranscriptRef.current = "";
    alreadySentRef.current = false;

    const recognition = new Rec();
    recognition.lang = lang === "hi" ? "hi-IN" : "en-US";
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      setLiveTranscript("");
      setRobotState("listening");
    };

    recognition.onresult = (event) => {
      let full = "";
      let isFinalResult = false;
      for (let i = 0; i < event.results.length; i++) {
        const resItem = event.results[i];
        const part = resItem?.[0]?.transcript || "";
        full += part;
        if (resItem?.isFinal) isFinalResult = true;
      }
      const trimmed = full.trim();
      if (trimmed) {
        capturedTranscriptRef.current = trimmed;
        setLiveTranscript(trimmed);
        setInput(trimmed);
      }

      // If user is NOT holding the button down anymore and speech finalized, send immediately!
      if (!holdingRef.current && isFinalResult && trimmed && !alreadySentRef.current) {
        alreadySentRef.current = true;
        setIsListening(false);
        setLiveTranscript("");
        try {
          recognition.stop();
        } catch {}
        sendMessageRef.current(trimmed);
      }
    };

    recognition.onerror = (ev) => {
      const code = ev?.error || "";
      setIsListening(false);
      setLiveTranscript("");
      holdingRef.current = false;

      if (code === "not-allowed" || code === "service-not-allowed") {
        setLiveTalk(false);
        liveTalkRef.current = false;
        setMicStatus("Allow Microphone in browser bar");
        setMessages((prev) => [
          ...prev,
          {
            id: `mic-perm-${Date.now()}`,
            role: "assistant",
            text:
              lang === "hi"
                ? "माइक्रोफ़ोन की अनुमति बंद है। कृपया ब्राउज़र के एड्रेस बार में लॉक/माइक आइकन पर क्लिक करके Microphone को Allow करें।"
                : "Microphone permission is blocked. Click the lock/mic icon in your browser's address bar, set Microphone to Allow, and try holding the mic button again.",
          },
        ]);
        setRobotState("error");
      } else if (code === "audio-capture") {
        setMicStatus("No microphone detected");
        setRobotState("error");
      } else if (code === "network") {
        setMicStatus("Speech service needs internet");
        setRobotState("error");
      } else if (code === "no-speech") {
        setMicStatus(lang === "hi" ? "आवाज़ नहीं सुनाई दी — दोबारा बोलें" : "Didn't hear you — hold & speak clearly");
        setRobotState("idle");
      } else if (code !== "aborted") {
        setRobotState("idle");
      }
    };

    recognition.onend = () => {
      setIsListening(false);
      setLiveTranscript("");
      const text = capturedTranscriptRef.current.trim();
      if (text && !alreadySentRef.current) {
        alreadySentRef.current = true;
        capturedTranscriptRef.current = "";
        holdingRef.current = false;
        sendMessageRef.current(text);
      } else {
        holdingRef.current = false;
        setRobotState("idle");
      }
    };

    recognitionRef.current = recognition;
    setIsListening(true);
    setLiveTranscript("");
    setRobotState("listening");
    try {
      recognition.start();
    } catch {
      setIsListening(false);
      holdingRef.current = false;
      setMicStatus("Tap again to start mic");
      setRobotState("idle");
    }
  };

  const handleHoldRelease = () => {
    if (!holdingRef.current) return;
    const heldMs = Date.now() - holdStartMsRef.current;
    // If user only quick-tapped (<350ms), keep recording open so they can finish speaking!
    if (heldMs < 350) {
      holdingRef.current = false;
      holdModeRef.current = false;
      return;
    }
    holdingRef.current = false;
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
    }
    setTimeout(() => {
      const text = capturedTranscriptRef.current.trim();
      if (text && !alreadySentRef.current) {
        alreadySentRef.current = true;
        capturedTranscriptRef.current = "";
        setIsListening(false);
        setLiveTranscript("");
        sendMessageRef.current(text);
      }
    }, 320);
  };

  const toggleVoiceInput = () => {
    if (isListening && recognitionRef.current) {
      holdingRef.current = false;
      try {
        recognitionRef.current.stop();
      } catch {}
      setIsListening(false);
      setLiveTranscript("");
      setRobotState("idle");
      return;
    }
    startVoiceRecording(false);
  };

  startListeningRef.current = () => {
    if (!isListening && liveTalkRef.current) {
      startVoiceRecording(false);
    }
  };

  const handleToggleLiveTalk = () => {
    if (liveTalk) {
      setLiveTalk(false);
      liveTalkRef.current = false;
      if (isListening && recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
        setIsListening(false);
      }
      stopSpeaking();
    } else {
      setVoiceEnabled(true);
      setLiveTalk(true);
      liveTalkRef.current = true;
      if (!isListening) {
        toggleVoiceInput();
      }
    }
  };

  const getWelcomeForLang = (mode: LangMode) =>
    mode === "hi" ? WELCOME_HI : WELCOME_EN;

  const handleToggleLanguage = () => {
    const next: LangMode = lang === "en" ? "hi" : "en";
    setLang(next);
    stopSpeaking();
    const greeting = getWelcomeForLang(next);
    setMessages((prev) => [
      ...prev,
      {
        id: `lang-${Date.now()}`,
        role: "assistant",
        text: greeting,
      },
    ]);
    if (voiceEnabled) {
      speakText(greeting, next);
    }
  };

  const handleActionClick = (action: ActionLink) => {
    if (!action.external && action.href.startsWith("#")) {
      const el = document.querySelector(action.href);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        setMinimized(true);
      }
    }
  };

  const statusLabel: Record<RobotState, string> = {
    idle: "Online · Ready",
    listening: "Listening...",
    thinking: "Thinking...",
    speaking: "Speaking...",
    happy: "Happy to Help",
    error: "Check Connection",
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[90] flex flex-col items-end">
      {/* Chat Panel */}
      <AnimatePresence>
        {open && !minimized && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={
              screenShake
                ? {
                    opacity: 1,
                    x: [0, -14, 14, -10, 10, -5, 5, 0],
                    y: [0, -8, 8, -5, 5, 0],
                    scale: 1,
                  }
                : { opacity: 1, x: 0, y: 0, scale: 1 }
            }
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ duration: screenShake ? 0.45 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-3 w-[calc(100vw-2rem)] sm:w-[395px] max-h-[82vh] flex flex-col rounded-3xl bg-[#041026]/32 backdrop-blur-md border border-[#00E5FF]/45 text-white shadow-[0_0_55px_-8px_rgba(0,200,255,0.45),inset_0_0_32px_rgba(0,180,255,0.14)] overflow-hidden"
          >
            {/* Holographic Screen Crack Overlay when Angry Robot Punches Screen! */}
            <AnimatePresence>
              {screenCracked && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-red-500/12"
                >
                  <svg
                    viewBox="0 0 300 300"
                    className="w-full h-full opacity-90 drop-shadow-[0_0_12px_rgba(0,229,255,0.95)]"
                  >
                    <g stroke="#E0F7FF" strokeWidth="2" fill="none" strokeLinecap="round">
                      <circle cx="150" cy="120" r="14" stroke="#FF4D4F" strokeWidth="2.5" />
                      <path d="M150 120 L85 45 L40 20 M150 120 L225 38 L275 18 M150 120 L268 128 L295 145 M150 120 L232 225 L268 278 M150 120 L135 235 L118 290 M150 120 L55 182 L12 215 M150 120 L35 105 L8 88" />
                      <path d="M112 78 L155 62 L196 76 M195 124 L182 170 L142 184 L95 156 L92 112" strokeWidth="1.2" opacity="0.8" />
                    </g>
                  </svg>
                </motion.div>
              )}
            </AnimatePresence>
            {/* Iron Man Glowing HUD Corner Brackets */}
            <span className="pointer-events-none absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#00E5FF]/90 rounded-tl-md z-20" />
            <span className="pointer-events-none absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#00E5FF]/90 rounded-tr-md z-20" />
            <span className="pointer-events-none absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#00E5FF]/90 rounded-bl-md z-20" />
            <span className="pointer-events-none absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#00E5FF]/90 rounded-br-md z-20" />

            {/* Top Bar (Transparent HUD) */}
            <div className="px-4 py-2.5 bg-[#031229]/35 backdrop-blur-sm border-b border-[#00E5FF]/25 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`w-2 h-2 rounded-full ${
                    robotState === "error"
                      ? "bg-amber-400"
                      : robotState === "listening" || robotState === "speaking"
                      ? "bg-[#00F0FF] animate-ping"
                      : "bg-emerald-400"
                  }`}
                />
                <span className="font-display font-bold text-xs sm:text-sm tracking-wider text-white">
                  NEXVORA AI
                </span>
                <Sparkles className="w-3.5 h-3.5 text-[#00D4FF]" />
                <span className="text-[10px] font-mono text-sky-300/80 hidden sm:inline">
                  · {statusLabel[robotState]}
                </span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleToggleLiveTalk}
                  title="Hands-free continuous voice conversation"
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[10px] font-mono font-semibold transition ${
                    liveTalk
                      ? "bg-[#00E5FF]/30 border-[#00E5FF] text-white shadow-[0_0_12px_rgba(0,229,255,0.6)] animate-pulse"
                      : "bg-white/10 hover:bg-[#00A3FF]/30 border-white/15 text-sky-100"
                  }`}
                >
                  <Mic className="w-3 h-3 text-[#00E5FF]" />
                  {liveTalk ? "Live On" : "Talk"}
                </button>
                <button
                  type="button"
                  onClick={handleToggleLanguage}
                  title="Switch English / Hindi"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 hover:bg-[#00A3FF]/30 border border-white/15 text-[10px] font-mono font-semibold text-sky-100 transition"
                >
                  <Globe className="w-3 h-3 text-[#00D4FF]" />
                  {lang === "en" ? "EN" : "हिंदी"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (voiceEnabled) stopSpeaking();
                    setVoiceEnabled((v) => !v);
                  }}
                  title={voiceEnabled ? "Mute AI Voice" : "Enable AI Voice"}
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-sky-200 transition"
                >
                  {voiceEnabled ? (
                    <Volume2 className="w-3.5 h-3.5" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setMinimized(true)}
                  aria-label="Minimize NEXVORA AI"
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 transition"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLiveTalk(false);
                    liveTalkRef.current = false;
                    stopSpeaking();
                    setOpen(false);
                    setMinimized(false);
                  }}
                  aria-label="Close NEXVORA AI"
                  className="p-1.5 rounded-full bg-white/10 hover:bg-red-500/40 text-slate-200 transition"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 3D HOLOGRAM PROJECTOR STAGE (Transparent Iron Man Projection) */}
            <div className="relative h-[196px] shrink-0 overflow-hidden bg-[radial-gradient(ellipse_at_bottom,rgba(0,220,255,0.28)_0%,rgba(124,58,237,0.14)_40%,rgba(2,12,28,0.12)_78%)] border-b border-[#00E5FF]/25 flex items-center justify-center">
              {/* Holographic Scanlines Overlay */}
              <div
                className="absolute inset-0 pointer-events-none opacity-25"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg, rgba(0,229,255,0.22) 0px, rgba(0,229,255,0.22) 1px, transparent 1px, transparent 4px)",
                }}
              />

              {/* Upward Volumetric Projector Light Cone */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[280px] h-[190px] pointer-events-none"
                style={{
                  clipPath: "polygon(32% 100%, 68% 100%, 100% 0%, 0% 0%)",
                  background:
                    "linear-gradient(0deg, rgba(0,235,255,0.52) 0%, rgba(139,92,246,0.24) 48%, rgba(0,180,255,0.02) 100%)",
                  filter: "blur(6px)",
                }}
              />

              {/* Initial Projector Beam Burst Flash */}
              <AnimatePresence>
                {beamBurst && (
                  <motion.div
                    initial={{ opacity: 0.95, scaleY: 0.1 }}
                    animate={{ opacity: 0, scaleY: 1.45 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 origin-bottom pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(ellipse at 50% 100%, rgba(255,255,255,0.95) 0%, rgba(0,240,255,0.75) 28%, rgba(139,92,246,0.45) 58%, transparent 82%)",
                    }}
                  />
                )}
              </AnimatePresence>

              {/* Background Live Holographic Audio Waveform Bars */}
              <div className="absolute inset-x-4 bottom-7 flex items-end justify-between gap-1 h-16 opacity-55 pointer-events-none">
                {Array.from({ length: 28 }).map((_, idx) => {
                  const baseH = 12 + ((idx * 17) % 34);
                  const active = isSpeaking || isListening;
                  return (
                    <motion.span
                      key={idx}
                      className="w-[3px] rounded-full bg-gradient-to-t from-[#7C3AED] via-[#00B4FF] to-[#67E8F9]"
                      animate={
                        active
                          ? {
                              height: [
                                `${Math.max(8, baseH * 0.45)}px`,
                                `${Math.min(58, baseH * 1.45)}px`,
                                `${Math.max(10, baseH * 0.6)}px`,
                              ],
                            }
                          : { height: `${Math.max(6, baseH * 0.38)}px` }
                      }
                      transition={{
                        duration: 0.45 + (idx % 5) * 0.1,
                        repeat: active ? Infinity : 0,
                        ease: "easeInOut",
                      }}
                    />
                  );
                })}
              </div>

              {/* Left Floating Neon Purple Chat Bubble [...] */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-5 top-7 px-3 py-1.5 rounded-xl border border-fuchsia-400/75 bg-fuchsia-500/15 shadow-[0_0_20px_rgba(217,70,239,0.5)] backdrop-blur-sm pointer-events-none"
              >
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-300 shadow-[0_0_8px_#f0abfc]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-300 shadow-[0_0_8px_#f0abfc]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-300 shadow-[0_0_8px_#f0abfc]" />
                </div>
              </motion.div>

              {/* Right Floating Neon Cyan Code Bubble </> */}
              <motion.div
                animate={{ y: [4, -4, 4] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute right-5 top-7 px-2.5 py-1 rounded-xl border border-cyan-300/80 bg-cyan-400/15 shadow-[0_0_20px_rgba(34,211,238,0.55)] backdrop-blur-sm pointer-events-none"
              >
                <span className="font-mono text-xs font-bold text-cyan-200 tracking-wider">
                  &lt;/&gt;
                </span>
              </motion.div>

              {/* Full 3D Hologram Robot (Click / Tap to Slap like Talking Tom!) */}
              <motion.div
                initial={{ opacity: 0, y: 36, scale: 0.65 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                onClick={handleSlapRobot}
                title="Click or tap the robot to poke / slap!"
                className="relative z-10 -mt-3 cursor-pointer active:scale-95 transition-transform"
              >
                <NexvoraRobot3D
                  state={robotState}
                  size={180}
                  hologramMode
                  faceMood={faceMood}
                  robotTheme={robotTheme}
                  actionTrigger={actionTrigger}
                />
              </motion.div>

              {/* Playful Talking-Tom Reaction / Stunt Pop Bubble */}
              <AnimatePresence>
                {slapBubble && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.85 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.9 }}
                    className="absolute top-2 left-1/2 -translate-x-1/2 z-20 px-3 py-1 rounded-full bg-[#04142E]/85 border border-[#00E5FF]/65 text-[11px] font-semibold text-cyan-50 shadow-[0_0_18px_rgba(0,229,255,0.5)] whitespace-nowrap pointer-events-none"
                  >
                    {slapBubble}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Glowing Projector Base Emitter Disc */}
              <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-3 rounded-full bg-cyan-300/70 blur-md pointer-events-none" />
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 rounded-full bg-white shadow-[0_0_18px_4px_#00E5FF] pointer-events-none" />
            </div>

            {/* Interactive Face Emoji, Robot Skin Customizer & Stunt Controls */}
            <div className="px-3 py-1.5 bg-[#031026]/45 border-b border-[#00E5FF]/20 space-y-1.5 shrink-0">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  {(
                    [
                      { id: "normal", icon: "🤖", label: "Normal" },
                      { id: "happy", icon: "😊", label: "Happy" },
                      { id: "angry", icon: "😠", label: "Angry" },
                      { id: "sad", icon: "😢", label: "Sad" },
                      { id: "cool", icon: "😎", label: "Cool" },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setFaceMood(m.id)}
                      title={`Face: ${m.label}`}
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs transition border ${
                        faceMood === m.id
                          ? "bg-[#00E5FF]/30 border-[#00E5FF] scale-110 shadow-[0_0_10px_rgba(0,229,255,0.6)]"
                          : "bg-white/6 border-white/10 hover:bg-white/15"
                      }`}
                    >
                      {m.icon}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => triggerStunt("flip")}
                    title="360° Backflip Stunt"
                    className="px-2 py-1 rounded-full bg-[#041A3B]/65 hover:bg-[#00C8FF]/35 border border-[#00E5FF]/35 text-[10px] font-mono text-cyan-100 transition"
                  >
                    ⚡ Flip
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerStunt("spin")}
                    title="360° Tornado Spin"
                    className="px-2 py-1 rounded-full bg-[#041A3B]/65 hover:bg-[#00C8FF]/35 border border-[#00E5FF]/35 text-[10px] font-mono text-cyan-100 transition"
                  >
                    🌀 Spin
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerStunt("dance")}
                    title="Hologram Dance + Music"
                    className="px-2 py-1 rounded-full bg-[#041A3B]/65 hover:bg-[#00C8FF]/35 border border-[#00E5FF]/35 text-[10px] font-mono text-cyan-100 transition"
                  >
                    💃 Dance
                  </button>
                </div>
              </div>

              {/* Customize Robot Body & Glow Color */}
              <div className="flex items-center justify-between gap-2 pt-0.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-200/80">
                  Robot Skin:
                </span>
                <div className="flex items-center gap-1.5">
                  {(
                    [
                      { id: "silver", bg: "#E8EEF8", ring: "#00E5FF", label: "Silver Cyber" },
                      { id: "gold", bg: "#F5C542", ring: "#DC2626", label: "Iron Gold" },
                      { id: "dark", bg: "#1E293B", ring: "#A855F7", label: "Stealth Purple" },
                      { id: "pink", bg: "#F9A8D4", ring: "#EC4899", label: "Rose Cyber" },
                      { id: "green", bg: "#6EE7B7", ring: "#10B981", label: "Emerald Matrix" },
                    ] as const
                  ).map((skin) => (
                    <button
                      key={skin.id}
                      type="button"
                      onClick={() => setRobotTheme(skin.id)}
                      title={`Customize Robot: ${skin.label}`}
                      style={{
                        backgroundColor: skin.bg,
                        boxShadow:
                          robotTheme === skin.id
                            ? `0 0 0 2px #041026, 0 0 0 3.5px ${skin.ring}`
                            : undefined,
                      }}
                      className={`w-4 h-4 rounded-full transition-transform ${
                        robotTheme === skin.id ? "scale-125" : "opacity-80 hover:opacity-100"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 min-h-[240px] max-h-[380px]"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-[#0077FF]/75 to-[#00D4FF]/65 backdrop-blur-md border border-[#67E8F9]/55 text-white rounded-br-sm shadow-[0_0_20px_rgba(0,180,255,0.3)]"
                        : "bg-[#04142E]/55 backdrop-blur-md border border-[#00E5FF]/35 text-cyan-50 rounded-bl-sm shadow-[0_0_16px_rgba(0,160,255,0.18)]"
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.previews && msg.previews.length > 0 && (
                    <div className="mt-2.5 flex gap-2.5 overflow-x-auto pb-1 max-w-full w-full">
                      {msg.previews.map((site) => (
                        <a
                          key={site.name}
                          href={site.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group shrink-0 w-[205px] rounded-2xl overflow-hidden bg-[#04142E]/75 border border-[#00E5FF]/40 hover:border-[#67E8F9] shadow-[0_0_20px_rgba(0,180,255,0.28)] transition"
                        >
                          <div className="relative h-[112px] w-full overflow-hidden bg-black/50">
                            <img
                              src={site.image}
                              alt={site.name}
                              loading="lazy"
                              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                            />
                            <span className="absolute top-1.5 right-1.5 px-2 py-0.5 rounded-full bg-black/65 border border-[#00E5FF]/50 text-[9px] font-mono text-cyan-200">
                              LIVE ↗
                            </span>
                          </div>
                          <div className="px-2.5 py-2">
                            <div className="text-[11px] font-bold text-white truncate">
                              {site.name}
                            </div>
                            <div className="text-[10px] font-mono text-cyan-200/80 truncate">
                              {site.category}
                            </div>
                          </div>
                        </a>
                      ))}
                    </div>
                  )}

                  {msg.actions && msg.actions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5 max-w-[92%]">
                      {msg.actions.map((act) =>
                        act.external ? (
                          <a
                            key={act.label}
                            href={act.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#00A3FF]/15 hover:bg-[#00A3FF]/30 border border-[#00D4FF]/35 text-[11px] font-medium text-sky-200 transition"
                          >
                            {act.label}
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        ) : (
                          <button
                            key={act.label}
                            type="button"
                            onClick={() => handleActionClick(act)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#00A3FF]/20 hover:bg-[#00A3FF]/35 border border-[#00D4FF]/40 text-[11px] font-medium text-sky-100 transition"
                          >
                            {act.label}
                          </button>
                        )
                      )}
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-2 text-xs text-sky-300/90 px-2">
                  <span className="w-2 h-2 rounded-full bg-[#00D4FF] animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-[#00D4FF] animate-bounce [animation-delay:120ms]" />
                  <span className="w-2 h-2 rounded-full bg-[#00D4FF] animate-bounce [animation-delay:240ms]" />
                  <span className="font-mono text-[11px]">NEXVORA AI is thinking...</span>
                </div>
              )}
            </div>

            {/* Live Recording / Listening Indicator Bar */}
            {isListening && (
              <div className="px-4 py-1.5 bg-red-500/20 border-t border-red-400/50 flex items-center justify-between gap-2 text-[11px] text-cyan-50">
                <span className="font-mono truncate">
                  🔴{" "}
                  {liveTranscript
                    ? `"${liveTranscript}"`
                    : holdModeRef.current
                    ? lang === "hi"
                      ? "रिकॉर्ड हो रहा है... भेजने के लिए छोड़ें!"
                      : "Recording... Release mic to send!"
                    : lang === "hi"
                    ? "सुन रही हूँ... अब बोलिए!"
                    : "Listening... Speak now!"}
                </span>
                <button
                  type="button"
                  onClick={toggleVoiceInput}
                  className="shrink-0 px-2.5 py-0.5 rounded-full bg-red-500/35 border border-red-400/60 text-red-100 font-semibold"
                >
                  Stop
                </button>
              </div>
            )}

            {/* Mic Status Notice */}
            {micStatus && !isListening && (
              <div className="px-4 py-1 bg-amber-500/20 border-t border-amber-400/40 text-[10.5px] font-mono text-amber-100 flex items-center justify-between">
                <span>🎙️ {micStatus}</span>
                <button
                  type="button"
                  onClick={() => setMicStatus(null)}
                  className="text-amber-200 hover:text-white ml-2"
                >
                  ✕
                </button>
              </div>
            )}

            {/* Stop Speaking Bar */}
            {isSpeaking && (
              <div className="px-4 py-1.5 bg-[#00A3FF]/15 border-t border-[#00A3FF]/25 flex items-center justify-between text-[11px] text-sky-200">
                <span className="font-mono">Speaking response...</span>
                <button
                  type="button"
                  onClick={stopSpeaking}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-500/25 hover:bg-red-500/40 border border-red-400/40 text-red-100 font-semibold transition"
                >
                  <Square className="w-2.5 h-2.5 fill-current" />
                  Stop
                </button>
              </div>
            )}

            {/* Quick Prompt Chips (Transparent HUD) */}
            <div className="px-3.5 pt-2 pb-1 flex items-center gap-1.5 overflow-x-auto border-t border-[#00E5FF]/20 bg-[#031024]/25 shrink-0">
              {(lang === "hi" ? QUICK_PROMPTS_HI : QUICK_PROMPTS_EN).map(
                (prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="shrink-0 px-2.5 py-1 rounded-full bg-[#041A3B]/55 hover:bg-[#00C8FF]/35 border border-[#00E5FF]/35 text-[11px] font-medium text-cyan-50 transition"
                  >
                    {prompt}
                  </button>
                )
              )}
            </div>

            {/* Input Form + Voice Mic (Transparent HUD) */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="p-3 bg-[#031026]/40 backdrop-blur-md border-t border-[#00E5FF]/25 flex items-center gap-2 shrink-0"
            >
              <button
                type="button"
                onMouseDown={() => {
                  if (isListening) {
                    toggleVoiceInput();
                  } else {
                    startVoiceRecording(true);
                  }
                }}
                onMouseUp={() => handleHoldRelease()}
                onTouchStart={(e) => {
                  e.preventDefault();
                  if (isListening) {
                    toggleVoiceInput();
                  } else {
                    startVoiceRecording(true);
                  }
                }}
                onTouchEnd={(e) => {
                  e.preventDefault();
                  handleHoldRelease();
                }}
                onContextMenu={(e) => e.preventDefault()}
                title="Hold to record voice & release to send (or tap to speak)"
                className={`h-10 px-3 rounded-full flex items-center justify-center gap-1.5 shrink-0 transition border select-none touch-none text-[11px] font-semibold ${
                  isListening
                    ? "bg-red-500/55 border-red-300 text-white scale-105 shadow-[0_0_20px_rgba(239,68,68,0.75)] animate-pulse"
                    : "bg-[#041A3B]/70 border-[#00E5FF]/50 text-cyan-100 hover:bg-[#00C8FF]/35 hover:border-[#00E5FF]"
                }`}
              >
                {isListening ? (
                  <>
                    <MicOff className="w-3.5 h-3.5" />
                    <span>{lang === "hi" ? "भेजें" : "Release"}</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-3.5 h-3.5 text-[#00E5FF]" />
                    <span>{lang === "hi" ? "बोलें" : "Hold"}</span>
                  </>
                )}
              </button>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  lang === "hi"
                    ? "कौस्तुभ या नेक्सवोरा वेब के बारे में पूछें..."
                    : "Ask about Kaustubh, projects, or NEXVORA..."
                }
                className="flex-1 bg-[#041A3B]/50 border border-[#00E5FF]/35 rounded-full px-4 py-2.5 text-xs text-white placeholder:text-cyan-100/65 focus:outline-none focus:border-[#00E5FF] focus:bg-[#041A3B]/70"
              />

              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="w-10 h-10 rounded-full bg-gradient-to-r from-[#2456F5] to-[#00B4FF] text-white flex items-center justify-center shrink-0 hover:brightness-110 transition disabled:opacity-40 shadow-[0_0_18px_rgba(0,180,255,0.45)]"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating 3D Robot Launcher Button */}
      <motion.button
        type="button"
        onClick={() => {
          if (!open || minimized) {
            playHologramChime();
            setBeamBurst(true);
            setTimeout(() => setBeamBurst(false), 760);
            setOpen(true);
            setMinimized(false);
            if (!hasGreetedRef.current && voiceEnabled) {
              hasGreetedRef.current = true;
              setTimeout(() => {
                speakText(getWelcomeForLang(lang), lang);
              }, 340);
            }
          } else {
            stopSpeaking();
            setMinimized(true);
          }
        }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        aria-label="Open NEXVORA AI Assistant"
        className="group relative flex items-center gap-2 rounded-full p-1.5 pr-4 bg-[#031229]/35 backdrop-blur-md border border-[#00E5FF]/55 shadow-[0_0_36px_-4px_rgba(0,210,255,0.6),inset_0_0_18px_rgba(0,200,255,0.2)] hover:border-[#67E8F9] hover:bg-[#031229]/50 transition"
      >
        <span className="absolute -inset-1.5 rounded-full bg-[#00D4FF]/20 blur-md opacity-75 group-hover:opacity-100 transition pointer-events-none" />
        <div className="relative w-14 h-14 rounded-full bg-[#020B1C]/45 border border-[#00E5FF]/55 flex items-center justify-center overflow-hidden shrink-0 shadow-[0_0_20px_rgba(0,220,255,0.35)]">
          <NexvoraRobot3D state={open ? robotState : "idle"} size={64} />
        </div>
        <div className="relative text-left hidden sm:block drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
          <div className="flex items-center gap-1">
            <span className="text-xs font-bold tracking-wider text-white">
              NEXVORA AI
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-pulse" />
          </div>
          <span className="block text-[10px] font-mono text-cyan-200">
            {open && !minimized ? "Hologram Active" : "Click to Project"}
          </span>
        </div>
      </motion.button>
    </div>
  );
}
