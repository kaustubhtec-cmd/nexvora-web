"use client";

import React from "react";
import Link from "next/link";
import { Github, Instagram, Linkedin, Twitter, Mail, Lock, ArrowUpRight } from "lucide-react";
import type { SiteSettings } from "@/lib/types";

interface FooterProps {
  settings: SiteSettings;
}

export function Footer({ settings }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#090A0F] text-slate-400 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <div className="font-display text-xl font-bold text-white tracking-tight">
              NEXVORA<span className="text-[#3B82F6]">.Web</span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              NEXVORA Web — Build Beyond Digital. Bespoke websites, UI/UX
              design, animations, and custom web development for modern
              businesses and startups.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={settings.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#090A0F] text-xs font-bold hover:bg-[#2563EB] hover:text-white transition"
              >
                <Github className="w-4 h-4" />
                Follow on GitHub
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a href={settings.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#2563EB] hover:text-white transition">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={settings.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#2563EB] hover:text-white transition">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href={settings.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#2563EB] hover:text-white transition">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <div className="text-xs font-mono uppercase tracking-widest text-white mb-3">
              Navigation
            </div>
            <div><a href="#home" className="hover:text-white">Home</a></div>
            <div><a href="#demos" className="hover:text-white">Live Demo Websites</a></div>
            <div><a href="#services" className="hover:text-white">Services</a></div>
            <div><a href="#pricing" className="hover:text-white">Pricing</a></div>
            <div><a href="#contact" className="hover:text-white">Contact</a></div>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm">
            <div className="text-xs font-mono uppercase tracking-widest text-white mb-3">
              Connect
            </div>
            <a href={`mailto:${settings.email}`} className="flex items-center gap-2 text-slate-300 hover:text-white">
              <Mail className="w-4 h-4 text-[#3B82F6]" />
              {settings.email}
            </a>
            <a href={settings.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-300 hover:text-white">
              <Github className="w-4 h-4 text-white" />
              github.com/kaustubhtec-cmd
            </a>
            <p className="text-xs text-slate-500 pt-1">{settings.location}</p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {year} NEXVORA Web. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] text-slate-600">
              Build Beyond Digital
            </span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 text-[10px] font-mono text-slate-600 hover:text-slate-300 transition-colors"
            >
              <Lock className="w-2.5 h-2.5" />
              Owner Sign In
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
