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

  if (!clientEmail && notifications.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            className="w-[330px] sm:w-[370px] rounded-3xl bg-[#0B0D14] text-white border border-white/15 shadow-[0_32px_80px_-15px_rgba(0,0,0,0.65)] overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquareText className="w-4 h-4 text-[#60A5FA]" />
                <span className="font-display font-bold text-sm">
                  Messages from NEXVORA Web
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
              {notifications.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6">
                  Your inquiry is active for <strong className="text-white">{clientEmail}</strong>.
                  You’ll see NEXVORA’s reply right here &amp; in your email.
                </p>
              ) : (
                notifications.map((n) => (
                  <div
                    key={`${n.id}-${n.replied_at}`}
                    className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-1.5"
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

      {/* Floating Notification Bell Trigger */}
      <button
        type="button"
        onClick={() => {
          if (open) markAllSeen();
          setOpen((prev) => !prev);
        }}
        className="relative inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#111216] text-white border border-white/15 shadow-2xl hover:bg-[#2563EB] transition"
        aria-label="NEXVORA Web Messages"
      >
        <Bell className="w-4 h-4" />
        <span className="text-xs font-semibold">
          {unreadCount > 0 ? `${unreadCount} New Reply` : "Inbox"}
        </span>
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#2563EB] border-2 border-white text-[10px] font-bold flex items-center justify-center animate-bounce">
            {unreadCount}
          </span>
        )}
      </button>
    </div>
  );
}
