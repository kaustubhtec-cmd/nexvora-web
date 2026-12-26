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
import { NexvoraRobot3D, type RobotState } from "./NexvoraRobot3D";

interface ActionLink {
  label: string;
  href: string;
  external?: boolean;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  actions?: ActionLink[];
}

const WELCOME_EN =
  "Hey! I'm NEXVORA AI. Welcome to NEXVORA.WEB & Kaustubh's portfolio. I'm here to help you explore his work, skills, projects and Web NEXVORA. What would you like to know?";

const WELCOME_HI =
  "नमस्ते! मैं NEXVORA AI हूँ — Kaustubh के पोर्टफोलियो और NEXVORA.WEB का आधिकारिक AI असिस्टेंट। आप मुझसे उनके प्रोजेक्ट्स, स्किल्स, सेवाओं या नई वेबसाइट बनवाने के बारे में पूछ सकते हैं!";

const QUICK_PROMPTS_EN = [
  "Who is Kaustubh?",
  "Show live websites",
  "What services do you offer?",
  "How can I start a project?",
];

const QUICK_PROMPTS_HI = [
  "Kaustubh कौन हैं?",
  "लाइव प्रोजेक्ट्स दिखाओ",
  "वेबसाइट पैकेज प्राइस?",
  "संपर्क कैसे करें?",
];

interface SpeechRecognitionEventLike {
  results: {
    [index: number]: {
      [index: number]: { transcript: string };
    };
  };
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

export function NexvoraAiAssistant() {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [robotState, setRobotState] = useState<RobotState>("idle");
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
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

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setRobotState("idle");
  }, []);

  const speakText = useCallback(
    (text: string, targetLang: "en" | "hi") => {
      if (
        !voiceEnabled ||
        typeof window === "undefined" ||
        !("speechSynthesis" in window)
      ) {
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const clean = text.replace(/[•↗*#`_]/g, " ").replace(/\s+/g, " ").trim();
        const utter = new SpeechSynthesisUtterance(clean);
        utter.lang = targetLang === "hi" ? "hi-IN" : "en-IN";
        utter.rate = 1.02;
        utter.pitch = 1.04;

        const voices = window.speechSynthesis.getVoices();
        const preferred = voices.find((v) =>
          targetLang === "hi"
            ? v.lang.toLowerCase().startsWith("hi")
            : v.lang.toLowerCase().startsWith("en")
        );
        if (preferred) utter.voice = preferred;

        utter.onstart = () => {
          setIsSpeaking(true);
          setRobotState("speaking");
        };
        utter.onend = () => {
          setIsSpeaking(false);
          setRobotState("happy");
          setTimeout(() => setRobotState("idle"), 1800);
        };
        utter.onerror = () => {
          setIsSpeaking(false);
          setRobotState("idle");
        };
        window.speechSynthesis.speak(utter);
      } catch {
        setIsSpeaking(false);
      }
    },
    [voiceEnabled]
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

  const toggleVoiceInput = () => {
    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
      setIsListening(false);
      setRobotState("idle");
      return;
    }

    if (typeof window === "undefined") return;
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const Rec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!Rec) {
      setMessages((prev) => [
        ...prev,
        {
          id: `v-${Date.now()}`,
          role: "assistant",
          text:
            lang === "hi"
              ? "आपका ब्राउज़र वॉइस इनपुट सपोर्ट नहीं करता। कृपया नीचे टाइप करें।"
              : "Voice recognition is not supported in this browser. Please type your question below.",
        },
      ]);
      return;
    }

    stopSpeaking();
    const recognition = new Rec();
    recognition.lang = lang === "hi" ? "hi-IN" : "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      setIsListening(false);
      if (transcript.trim()) {
        sendMessage(transcript.trim());
      } else {
        setRobotState("idle");
      }
    };
    recognition.onerror = () => {
      setIsListening(false);
      setRobotState("error");
      setTimeout(() => setRobotState("idle"), 1800);
    };
    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    setIsListening(true);
    setRobotState("listening");
    try {
      recognition.start();
    } catch {
      setIsListening(false);
      setRobotState("idle");
    }
  };

  const handleToggleLanguage = () => {
    const next = lang === "en" ? "hi" : "en";
    setLang(next);
    stopSpeaking();
    setMessages((prev) => [
      ...prev,
      {
        id: `lang-${Date.now()}`,
        role: "assistant",
        text: next === "hi" ? WELCOME_HI : WELCOME_EN,
      },
    ]);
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
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] max-h-[78vh] flex flex-col rounded-3xl bg-[#070B14]/95 backdrop-blur-2xl border border-[#00A3FF]/35 text-white shadow-[0_24px_80px_-10px_rgba(0,115,255,0.5)] overflow-hidden"
          >
            {/* Header with live 3D Robot */}
            <div className="px-4 py-3 bg-gradient-to-r from-[#0A1020] via-[#0D1E45] to-[#0B1633] border-b border-[#00A3FF]/25 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="relative w-12 h-12 rounded-2xl bg-[#04070F] border border-[#00C8FF]/40 flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(0,180,255,0.35)] overflow-hidden">
                  <NexvoraRobot3D state={robotState} size={52} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-display font-bold text-sm tracking-wide text-white">
                      NEXVORA AI
                    </span>
                    <Sparkles className="w-3.5 h-3.5 text-[#00D4FF]" />
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-sky-300/90">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        robotState === "error"
                          ? "bg-amber-400"
                          : robotState === "listening" ||
                            robotState === "speaking"
                          ? "bg-[#00F0FF] animate-ping"
                          : "bg-emerald-400"
                      }`}
                    />
                    <span>{statusLabel[robotState]}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleToggleLanguage}
                  title="Switch English / Hindi"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/10 hover:bg-[#00A3FF]/30 border border-white/15 text-[10px] font-mono font-semibold text-sky-100 transition"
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
                    className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-[#1D4ED8] to-[#0099FF] text-white rounded-br-sm shadow-md"
                        : "bg-white/8 border border-white/12 text-slate-100 rounded-bl-sm"
                    }`}
                  >
                    {msg.text}
                  </div>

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

            {/* Quick Prompt Chips */}
            <div className="px-3.5 pt-2 pb-1 flex items-center gap-1.5 overflow-x-auto border-t border-white/10 shrink-0">
              {(lang === "hi" ? QUICK_PROMPTS_HI : QUICK_PROMPTS_EN).map(
                (prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="shrink-0 px-2.5 py-1 rounded-full bg-white/6 hover:bg-[#00A3FF]/25 border border-white/12 text-[11px] text-sky-100/90 transition"
                  >
                    {prompt}
                  </button>
                )
              )}
            </div>

            {/* Input Form + Voice Mic */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="p-3 bg-[#050811] border-t border-white/10 flex items-center gap-2 shrink-0"
            >
              <button
                type="button"
                onClick={toggleVoiceInput}
                title={isListening ? "Stop Listening" : "Speak to NEXVORA AI"}
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition border ${
                  isListening
                    ? "bg-red-500/25 border-red-400 text-red-200 animate-pulse"
                    : "bg-white/8 border-white/15 text-sky-300 hover:bg-[#00A3FF]/25 hover:border-[#00D4FF]/50"
                }`}
              >
                {isListening ? (
                  <MicOff className="w-4 h-4" />
                ) : (
                  <Mic className="w-4 h-4" />
                )}
              </button>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  lang === "hi"
                    ? "Kaustubh या NEXVORA.WEB के बारे में पूछें..."
                    : "Ask about Kaustubh, projects, or NEXVORA..."
                }
                className="flex-1 bg-white/8 border border-white/15 rounded-full px-4 py-2.5 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-[#00D4FF]"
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
          if (!open) {
            setOpen(true);
            setMinimized(false);
          } else if (minimized) {
            setMinimized(false);
          } else {
            setMinimized(true);
          }
        }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        aria-label="Open NEXVORA AI Assistant"
        className="group relative flex items-center gap-2 rounded-full p-1.5 pr-4 bg-[#070B14]/92 backdrop-blur-xl border border-[#00C8FF]/45 shadow-[0_12px_40px_-6px_rgba(0,145,255,0.6)] hover:border-[#00E5FF] transition"
      >
        <span className="absolute -inset-1 rounded-full bg-[#00A3FF]/20 blur-md opacity-75 group-hover:opacity-100 transition pointer-events-none" />
        <div className="relative w-14 h-14 rounded-full bg-[#04070F] border border-[#00D4FF]/40 flex items-center justify-center overflow-hidden shrink-0">
          <NexvoraRobot3D state={open ? robotState : "idle"} size={64} />
        </div>
        <div className="relative text-left hidden sm:block">
          <div className="flex items-center gap-1">
            <span className="text-xs font-bold tracking-wide text-white">
              NEXVORA AI
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E5FF] animate-pulse" />
          </div>
          <span className="block text-[10px] font-mono text-sky-300/90">
            {open && !minimized ? "Active" : "Ask me anything"}
          </span>
        </div>
      </motion.button>
    </div>
  );
}
