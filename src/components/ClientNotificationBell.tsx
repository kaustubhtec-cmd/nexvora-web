"use client";

import React, { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, X, MessageSquareText } from "lucide-react";

interface ClientNotification {
  id: string;
  website_type: string;
  admin_reply: string;
  replied_at: string;
}

export function ClientNotificationBell() {
  const [clientEmail, setClientEmail] = useState<string>("");
  const [lookupInput, setLookupInput] = useState<string>("");
  const [notifications, setNotifications] = useState<ClientNotification[]>([]);
  const [open, setOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchNotifications = useCallback(async (email: string) => {
    if (!email) return;
    try {
      const res = await fetch(
        `/api/client/notifications?email=${encodeURIComponent(email)}`
      );
      if (!res.ok) return;
      const data = await res.json();
      const list = (data.notifications || []) as ClientNotification[];
      setNotifications(list);

      const seenKey = `nexvora_seen_${email}`;
      const seenIds = new Set(
        JSON.parse(localStorage.getItem(seenKey) || "[]") as string[]
      );
      const unseen = list.filter((n) => !seenIds.has(`${n.id}:${n.replied_at}`));
      setUnreadCount(unseen.length);
      if (unseen.length > 0) {
        setOpen(true);
      }
    } catch {}
  }, []);

  useEffect(() => {
    const loadEmail = () => {
      const saved = localStorage.getItem("nexvora_client_email") || "";
      setClientEmail(saved);
      if (saved) fetchNotifications(saved);
    };
    loadEmail();

    const onSubmitted = () => loadEmail();
    window.addEventListener("nexvora:inquiry-submitted", onSubmitted);
    const timer = setInterval(() => {
      const saved = localStorage.getItem("nexvora_client_email") || "";
      if (saved) fetchNotifications(saved);
    }, 20000);

    return () => {
      window.removeEventListener("nexvora:inquiry-submitted", onSubmitted);
      clearInterval(timer);
    };
  }, [fetchNotifications]);

  const markAllSeen = () => {
    if (!clientEmail) return;
    const seenKey = `nexvora_seen_${clientEmail}`;
    localStorage.setItem(
      seenKey,
      JSON.stringify(notifications.map((n) => `${n.id}:${n.replied_at}`))
    );
    setUnreadCount(0);
  };

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = lookupInput.trim().toLowerCase();
    if (!cleaned || !cleaned.includes("@")) return;
    localStorage.setItem("nexvora_client_email", cleaned);
    setClientEmail(cleaned);
    fetchNotifications(cleaned);
    setLookupInput("");
  };

  return (
    <div className="relative pointer-events-auto">
      {/* Top Navbar Bell Button */}
      <button
        type="button"
        onClick={() => {
          if (open) markAllSeen();
          setOpen((prev) => !prev);
        }}
        className="relative w-10 h-10 rounded-full bg-white/90 backdrop-blur-xl border border-black/10 text-[#111216] hover:border-[#2563EB] hover:text-[#2563EB] flex items-center justify-center shadow-sm transition-colors"
        aria-label="Notifications"
        title="Messages from NEXVORA Web"
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-4.5 h-4.5 min-w-[18px] px-1 rounded-full bg-[#2563EB] text-white text-[10px] font-bold flex items-center justify-center shadow-md animate-bounce">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown Notification Popover */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-3 w-[320px] sm:w-[360px] rounded-3xl bg-[#0B0D14] text-white border border-white/15 shadow-[0_32px_80px_-15px_rgba(0,0,0,0.65)] overflow-hidden z-[70]"
          >
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquareText className="w-4 h-4 text-[#60A5FA]" />
                <span className="font-display font-bold text-sm">
                  Notifications
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  markAllSeen();
                  setOpen(false);
                }}
                className="p-1 rounded-full hover:bg-white/10 text-slate-400 hover:text-white"
                aria-label="Close notifications"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 max-h-[320px] overflow-y-auto space-y-3">
              {!clientEmail ? (
                <form onSubmit={handleLookup} className="space-y-3 py-2">
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Submitted a project inquiry? Enter your email to check live
                    replies from NEXVORA Web:
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      required
                      value={lookupInput}
                      onChange={(e) => setLookupInput(e.target.value)}
                      placeholder="you@email.com"
                      className="flex-1 px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-[#60A5FA]"
                    />
                    <button
                      type="submit"
                      className="px-3.5 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-semibold hover:bg-white hover:text-[#0B0D14] transition"
                    >
                      Check
                    </button>
                  </div>
                </form>
              ) : notifications.length === 0 ? (
                <div className="text-center py-5 space-y-2">
                  <p className="text-xs text-slate-300">
                    No replies yet for{" "}
                    <strong className="text-white">{clientEmail}</strong>.
                  </p>
                  <p className="text-[11px] text-slate-500">
                    You’ll get a notification here &amp; by email as soon as
                    NEXVORA replies.
                  </p>
                </div>
              ) : (
                notifications.map((n) => (
                  <div
                    key={`${n.id}-${n.replied_at}`}
                    className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-1.5 text-left"
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-blue-300">
                      <span>{n.website_type}</span>
                      <span>
                        {new Date(n.replied_at).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                    <p className="text-sm text-white leading-relaxed">
                      {n.admin_reply}
                    </p>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
