"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NexvoraLogo } from "./NexvoraLogo";
import { ClientNotificationBell } from "./ClientNotificationBell";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Portfolio", href: "#demos" },
  { label: "Logo AI", href: "#nexvora-logo" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [active, setActive] = useState("#home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 240;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.querySelector(NAV_LINKS[i].href);
        if (el && (el as HTMLElement).offsetTop <= y) {
          setActive(NAV_LINKS[i].href);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none px-4 sm:px-8 pt-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left Brand Mark (NEXVORA Geometric Circuit-N Logo) */}
        <a
          href="#home"
          className="pointer-events-auto inline-flex items-center px-3 py-1 rounded-full bg-white/90 backdrop-blur-xl border border-black/10 shadow-sm"
        >
          <NexvoraLogo className="scale-[0.86] origin-left" />
        </a>

        {/* Center Floating Pill Nav (Exact Video Center Nav) */}
        <nav
          className="pointer-events-auto hidden md:flex items-center gap-1 p-1.5 rounded-full bg-white/85 backdrop-blur-xl border border-black/10 shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActive(link.href)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[#111216] text-white shadow-sm"
                    : "text-slate-600 hover:text-[#111216]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Notification Bell + Electric Blue CTA Pill */}
        <div className="pointer-events-auto flex items-center gap-2.5">
          <ClientNotificationBell />

          <a
            href="#contact"
            className="hidden md:inline-flex group items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#2563EB] text-white text-xs font-semibold hover:bg-[#111216] transition-all duration-300 shadow-[0_10px_24px_-6px_rgba(37,99,235,0.5)]"
          >
            Start a project
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            className="md:hidden p-2.5 rounded-full bg-white/90 backdrop-blur-xl border border-black/10 text-[#111216]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="pointer-events-auto md:hidden mt-3 rounded-3xl bg-white/95 backdrop-blur-xl border border-black/10 p-4 shadow-2xl space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-2 w-full inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-[#2563EB] text-white text-xs font-semibold"
          >
            Start a project <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </header>
  );
}
