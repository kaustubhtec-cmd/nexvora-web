"use client";

import React, { useEffect, useState } from "react";
import { ShieldAlert } from "lucide-react";

export function ScreenProtection() {
  const [shielded, setShielded] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;

    const triggerShield = (durationMs = 2200) => {
      setShielded(true);
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setShielded(false), durationMs);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      // Block PrintScreen, Ctrl+P (Print), Ctrl+S (Save), Ctrl+U (Source), F12 / DevTools
      if (
        e.key === "PrintScreen" ||
        e.key === "F12" ||
        ((e.ctrlKey || e.metaKey) && (key === "p" || key === "s" || key === "u")) ||
        ((e.ctrlKey || e.metaKey) && e.shiftKey && (key === "i" || key === "j" || key === "c" || key === "s"))
      ) {
        e.preventDefault();
        triggerShield(2600);
        if (navigator.clipboard && e.key === "PrintScreen") {
          navigator.clipboard.writeText("Protected by NEXVORA Web").catch(() => {});
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === "PrintScreen") {
        triggerShield(2600);
        if (navigator.clipboard) {
          navigator.clipboard.writeText("Protected by NEXVORA Web").catch(() => {});
        }
      }
    };

    const onContextMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) {
        return;
      }
      e.preventDefault();
    };

    const onDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.tagName === "IMG") {
        e.preventDefault();
      }
    };

    // Blur screen if user switches to a snipping/capture tool
    const onVisibilityChange = () => {
      if (document.hidden) {
        setShielded(true);
      } else {
        setTimeout(() => setShielded(false), 350);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("contextmenu", onContextMenu);
    window.addEventListener("dragstart", onDragStart);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("contextmenu", onContextMenu);
      window.removeEventListener("dragstart", onDragStart);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  if (!shielded) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-[#090A0F]/95 backdrop-blur-2xl flex flex-col items-center justify-center text-white text-center px-6 select-none">
      <div className="w-16 h-16 rounded-2xl bg-[#2563EB]/20 border border-[#2563EB]/50 flex items-center justify-center mb-4">
        <ShieldAlert className="w-8 h-8 text-[#60A5FA]" />
      </div>
      <h2 className="font-display text-2xl font-bold tracking-tight">
        Screen Capture Protected
      </h2>
      <p className="mt-2 text-xs sm:text-sm text-slate-400 max-w-md">
        This website and its designs are protected by NEXVORA Web copyright and
        content security.
      </p>
    </div>
  );
}
