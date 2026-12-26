"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Lock,
  LogOut,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  Star,
  Upload,
  CheckCircle2,
  ExternalLink,
  FolderKanban,
  CreditCard,
  Inbox,
  Settings,
  ArrowLeft,
  Save,
  Loader2,
  MessageCircle,
  Edit3,
  X,
  RefreshCw,
  Cloud,
  Mail,
  Copy,
} from "lucide-react";
import {
  DEMO_CATEGORIES,
  type Inquiry,
  type PricingPackage,
  type Project,
  type SiteSettings,
} from "@/lib/types";
import {
  buildFormalLetterText,
  buildGmailComposeUrl,
  copyImageBlobToClipboard,
  generateInquiryLetterPng,
} from "@/lib/inquiry-letter-image";
import { NexvoraLogo } from "./NexvoraLogo";

interface AdminDashboardClientProps {
  initialAuthenticated: boolean;
  initialUsername: string;
}

type TabKey = "projects" | "pricing" | "inquiries" | "settings";

export function AdminDashboardClient({
  initialAuthenticated,
  initialUsername,
}: AdminDashboardClientProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [username, setUsername] = useState(initialUsername);

  // Login form state (strictly owner email + passcode or Google OAuth)
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginLoading, setLoginLoading] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const errParam = new URLSearchParams(window.location.search).get("error");
      if (errParam) setLoginError(errParam);
    }
  }, []);

  // Dashboard data
  const [activeTab, setActiveTab] = useState<TabKey>("projects");
  const [projects, setProjects] = useState<Project[]>([]);
  const [pricing, setPricing] = useState<PricingPackage[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [cloudSync, setCloudSync] = useState<boolean | null>(null);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [refreshingInquiries, setRefreshingInquiries] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Project modal state
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [showProjectForm, setShowProjectForm] = useState(false);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const fetchInquiriesOnly = useCallback(async (silent = false) => {
    if (!silent) setRefreshingInquiries(true);
    try {
      const inqRes = await fetch("/api/inquiries", { cache: "no-store" });
      if (inqRes.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (inqRes.ok) {
        const inqData = await inqRes.json();
        setInquiries(inqData.inquiries || []);
        if (typeof inqData.cloudSync === "boolean") {
          setCloudSync(inqData.cloudSync);
        }
      }
    } catch (err) {
      console.error("Failed to refresh inquiries:", err);
    } finally {
      if (!silent) setRefreshingInquiries(false);
    }
  }, []);

  const fetchAll = useCallback(async () => {
    setLoadingData(true);
    try {
      const [pRes, prRes, inqRes, setRes] = await Promise.all([
        fetch("/api/admin/projects", { cache: "no-store" }),
        fetch("/api/admin/pricing", { cache: "no-store" }),
        fetch("/api/inquiries", { cache: "no-store" }),
        fetch("/api/admin/settings", { cache: "no-store" }),
      ]);
      if (pRes.status === 401) {
        setAuthenticated(false);
        return;
      }
      const [pData, prData, inqData, setData] = await Promise.all([
        pRes.json(),
        prRes.json(),
        inqRes.json(),
        setRes.json(),
      ]);
      setProjects(pData.projects || []);
      setPricing(prData.pricing || []);
      setInquiries(inqData.inquiries || []);
      if (typeof inqData.cloudSync === "boolean") {
        setCloudSync(inqData.cloudSync);
      }
      setSettings(setData.settings || null);
    } catch (err) {
      console.error("Failed to fetch admin data:", err);
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      fetchAll();
      const timer = setInterval(() => {
        fetchInquiriesOnly(true);
      }, 15000);
      return () => clearInterval(timer);
    }
  }, [authenticated, fetchAll, fetchInquiriesOnly]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPass }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Access denied");
      setUsername(data.username);
      setAuthenticated(true);
      setLoginPass("");
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : "Verification failed");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-white circuit-grid-bg flex items-center justify-center p-6">
        <div className="w-full max-w-md glass-card rounded-3xl p-8 sm:p-10">
          <div className="flex flex-col items-center text-center mb-7">
            <NexvoraLogo />
            <div className="mt-5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-[11px] font-mono uppercase tracking-wider text-slate-600">
              <Lock className="w-3 h-3 text-[#0066FF]" />
              Owner-Only Protected Portal
            </div>
            <h1 className="mt-3 font-display text-2xl font-bold text-[#0A0C10]">
              Authorized Owner Verification
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Restricted strictly to the verified NEXVORA Web owner account.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-600 mb-1.5">
                Authorized Owner Email
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="Enter authorized email"
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#0066FF]"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-600 mb-1.5">
                Security Passcode
              </label>
              <input
                type="password"
                required
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                placeholder="Enter private passcode"
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#0066FF]"
              />
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full py-3.5 rounded-full bg-[#0A0C10] text-white text-sm font-semibold hover:bg-[#0066FF] transition-colors flex items-center justify-center gap-2"
            >
              {loginLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Lock className="w-4 h-4" />
              )}
              Verify &amp; Unlock
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-center text-xs text-slate-500">
            <Link href="/" className="inline-flex items-center gap-1 hover:text-[#0066FF]">
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const publishedCount = projects.filter((p) => p.published).length;
  const featuredCount = projects.filter((p) => p.featured).length;
  const newInquiriesCount = inquiries.filter((i) => i.status === "new").length;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0A0C10]">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <NexvoraLogo compact />
            <div>
              <div className="font-display font-bold text-base leading-tight">
                NEXVORA Admin
              </div>
              <div className="text-[11px] font-mono text-slate-500">
                Signed in as {username}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:border-[#0066FF] hover:text-[#0066FF]"
            >
              View Live Site
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A0C10] text-white text-xs font-semibold hover:bg-red-600 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-full bg-[#0A0C10] text-white text-xs font-semibold shadow-2xl">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          {toast}
        </div>
      )}

      <main className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* KPI Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard label="Total Demos" value={String(projects.length)} sub={`${publishedCount} Published`} />
          <KpiCard label="Featured Reels" value={String(featuredCount)} sub="Video Showcase" />
          <KpiCard label="New Inquiries" value={String(newInquiriesCount)} sub={`${inquiries.length} Total Leads`} accent />
          <KpiCard label="Pricing Tiers" value={String(pricing.length)} sub="Live on Site" />
        </div>

        {/* Tab Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {[
            { key: "projects", label: "Website Projects", icon: FolderKanban },
            { key: "pricing", label: "Pricing Packages", icon: CreditCard },
            { key: "inquiries", label: `Customer Inquiries (${inquiries.length})`, icon: Inbox },
            { key: "settings", label: "Contact Info", icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key as TabKey)}
                className={`shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all border ${
                  active
                    ? "bg-[#0A0C10] text-white border-[#0A0C10] shadow-md"
                    : "bg-white text-slate-600 border-slate-200 hover:border-[#0066FF] hover:text-[#0066FF]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {loadingData && (
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Loader2 className="w-4 h-4 animate-spin text-[#0066FF]" />
            Syncing dashboard...
          </div>
        )}

        {/* TAB 1: PROJECTS */}
        {activeTab === "projects" && (
          <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold">
                  Website Projects &amp; Demo Videos
                </h2>
                <p className="text-sm text-slate-500">
                  Add, edit, upload thumbnails/videos, feature in video showcase, or publish/unpublish.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingProject(null);
                  setShowProjectForm(true);
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0066FF] text-white text-xs sm:text-sm font-semibold hover:bg-[#0A0C10] transition-colors shadow-md"
              >
                <Plus className="w-4 h-4" />
                Add Website Project
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className={`rounded-2xl bg-white border overflow-hidden shadow-xs flex flex-col justify-between ${
                    proj.published ? "border-slate-200" : "border-amber-300 opacity-80"
                  }`}
                >
                  <div>
                    <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                      <img
                        src={proj.thumbnail_url}
                        alt={proj.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase font-semibold ${
                            proj.published
                              ? "bg-emerald-600 text-white"
                              : "bg-amber-500 text-white"
                          }`}
                        >
                          {proj.published ? "Published" : "Draft"}
                        </span>
                        {proj.featured && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#0066FF] text-white text-[10px] font-mono uppercase font-semibold">
                            Featured
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-4">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#0066FF]">
                        {proj.category}
                      </span>
                      <h3 className="font-display font-bold text-base mt-0.5">
                        {proj.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                        {proj.description}
                      </p>
                      <div className="mt-2 text-[11px] font-mono text-slate-400 truncate">
                        {proj.video_url ? "Video attached · " : "No video · "}
                        {proj.live_url}
                      </div>
                    </div>
                  </div>

                  <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        title={proj.published ? "Unpublish" : "Publish"}
                        onClick={async () => {
                          await fetch(`/api/admin/projects/${proj.id}`, {
                            method: "PATCH",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ published: !proj.published }),
                          });
                          fetchAll();
                          notify(proj.published ? "Project unpublished" : "Project published");
                        }}
                        className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-[#0066FF]"
                      >
                        {proj.published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        type="button"
                        title={proj.featured ? "Remove from Featured" : "Feature in Video Showcase"}
                        onClick={async () => {
                          await fetch(`/api/admin/projects/${proj.id}`, {
                            method: "PATCH",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ featured: !proj.featured }),
                          });
                          fetchAll();
                          notify(proj.featured ? "Removed from featured" : "Marked as featured");
                        }}
                        className={`p-2 rounded-lg bg-white border border-slate-200 ${
                          proj.featured ? "text-amber-500" : "text-slate-400 hover:text-amber-500"
                        }`}
                      >
                        <Star className="w-3.5 h-3.5 fill-current" />
                      </button>
                      <button
                        type="button"
                        title="Edit Project"
                        onClick={() => {
                          setEditingProject(proj);
                          setShowProjectForm(true);
                        }}
                        className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-[#0066FF]"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <button
                      type="button"
                      title="Delete Project"
                      onClick={async () => {
                        if (!confirm(`Delete "${proj.name}"?`)) return;
                        await fetch(`/api/admin/projects/${proj.id}`, { method: "DELETE" });
                        fetchAll();
                        notify("Project deleted");
                      }}
                      className="p-2 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-red-600 hover:border-red-200"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 2: PRICING */}
        {activeTab === "pricing" && (
          <section className="space-y-5">
            <div>
              <h2 className="font-display text-2xl font-bold">
                Edit Pricing Packages
              </h2>
              <p className="text-sm text-slate-500">
                Changes save directly to your database and update the public website immediately.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {pricing.map((pkg) => (
                <PricingEditorCard
                  key={pkg.id}
                  pkg={pkg}
                  onSave={async (updated) => {
                    await fetch("/api/admin/pricing", {
                      method: "PATCH",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify(updated),
                    });
                    fetchAll();
                    notify(`Updated ${updated.name}`);
                  }}
                />
              ))}
            </div>
          </section>
        )}

        {/* TAB 3: INQUIRIES */}
        {activeTab === "inquiries" && (
          <section className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold">
                  Customer Project Inquiries
                </h2>
                <p className="text-sm text-slate-500">
                  All inquiries submitted from your website appear here automatically (auto-refreshes every 15s). Reply via Email &amp; live site notification.
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                {cloudSync !== null && (
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold border ${
                      cloudSync
                        ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                        : "bg-amber-50 border-amber-200 text-amber-800"
                    }`}
                  >
                    <Cloud className="w-3.5 h-3.5" />
                    {cloudSync ? "Cloud Sync Active" : "Local Instance Storage"}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => fetchInquiriesOnly(false)}
                  disabled={refreshingInquiries}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-[#0066FF] hover:text-[#0066FF] transition disabled:opacity-60"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${
                      refreshingInquiries ? "animate-spin" : ""
                    }`}
                  />
                  Refresh
                </button>
              </div>
            </div>

            {cloudSync === false && (
              <div className="rounded-2xl bg-amber-50/80 border border-amber-200 px-4 py-3 text-xs text-amber-900">
                <strong>Tip for permanent cloud history on Vercel:</strong> In your{" "}
                <strong>Vercel Dashboard → Storage → Connect Upstash Redis</strong> to{" "}
                <code>nexvora-web</code>. Every inquiry is also forwarded directly to{" "}
                <strong>{settings?.email || "kaustubh.dev05@gmail.com"}</strong>.
              </div>
            )}

            {inquiries.length === 0 ? (
              <div className="rounded-3xl bg-white border border-slate-200 p-12 text-center text-slate-500">
                No inquiries yet. Leads submitted from your website will appear here automatically.
              </div>
            ) : (
              <div className="space-y-4">
                {inquiries.map((inq) => (
                  <InquiryAdminCard
                    key={inq.id}
                    inq={inq}
                    ownerEmail={settings?.email || "kaustubh.dev05@gmail.com"}
                    onUpdated={(msg) => {
                      fetchAll();
                      notify(msg);
                    }}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* TAB 4: SETTINGS */}
        {activeTab === "settings" && settings && (
          <SettingsEditor
            settings={settings}
            onSave={async (updated) => {
              await fetch("/api/admin/settings", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updated),
              });
              fetchAll();
              notify("Contact information updated");
            }}
          />
        )}
      </main>

      {/* Add/Edit Project Modal */}
      {showProjectForm && (
        <ProjectFormModal
          project={editingProject}
          onClose={() => setShowProjectForm(false)}
          onSaved={() => {
            setShowProjectForm(false);
            fetchAll();
            notify(editingProject ? "Project updated" : "New project added");
          }}
        />
      )}
    </div>
  );
}

function InquiryAdminCard({
  inq,
  ownerEmail,
  onUpdated,
}: {
  inq: Inquiry;
  ownerEmail: string;
  onUpdated: (msg: string) => void;
}) {
  const [replyText, setReplyText] = useState("");
  const [sending, setSending] = useState(false);
  const [copyingLetter, setCopyingLetter] = useState(false);

  const buildLetterPayload = () => ({
    name: inq.name,
    email: inq.email,
    businessName: inq.business_name,
    websiteType: inq.website_type,
    budgetRange: inq.budget_range,
    requirements: inq.requirements,
    toEmail: ownerEmail,
    createdAt: inq.created_at,
    mode: "admin_to_client" as const,
    adminReply: replyText.trim() || inq.admin_reply || undefined,
  });

  const handleCopyLetterOnly = async () => {
    setCopyingLetter(true);
    try {
      const { blob } = await generateInquiryLetterPng(buildLetterPayload());
      const ok = await copyImageBlobToClipboard(blob);
      onUpdated(
        ok
          ? "Letter Image copied! Press Ctrl+V in your email to paste it."
          : "Formal letter text copied to clipboard!"
      );
      if (!ok) {
        await navigator.clipboard.writeText(
          buildFormalLetterText(buildLetterPayload())
        );
      }
    } catch {
      alert("Could not generate letter image.");
    } finally {
      setCopyingLetter(false);
    }
  };

  const handleOpenCustomerMail = async () => {
    setCopyingLetter(true);
    try {
      const payload = buildLetterPayload();
      const { blob } = await generateInquiryLetterPng(payload);
      await copyImageBlobToClipboard(blob);
      const subject = `Re: Your ${inq.website_type} Inquiry — NEXVORA Web`;
      const body = buildFormalLetterText(payload);
      const gmailUrl = buildGmailComposeUrl({
        to: inq.email,
        subject,
        body,
      });
      window.open(gmailUrl, "_blank", "noopener,noreferrer");
      onUpdated(
        `Opened Gmail to ${inq.email} & copied Letter Image (press Ctrl+V to paste)`
      );
    } catch {
      window.location.href = `mailto:${inq.email}`;
    } finally {
      setCopyingLetter(false);
    }
  };

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    setSending(true);
    try {
      const res = await fetch(`/api/inquiries/${inq.id}/reply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: replyText }),
      });
      if (!res.ok) throw new Error("Failed to send reply");
      setReplyText("");
      onUpdated(`Reply sent to ${inq.name} (Website Notification + Email)`);
    } catch {
      alert("Could not send reply. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display font-bold text-lg">{inq.name}</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium">
              {inq.business_name}
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0066FF] font-semibold">
              {inq.website_type}
            </span>
            <span className="text-xs font-mono text-slate-500">
              Budget: {inq.budget_range}
            </span>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            {inq.requirements}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 font-mono">
            <span>{inq.email}</span>
            <span>{new Date(inq.created_at).toLocaleString()}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={inq.status}
            onChange={async (e) => {
              await fetch(`/api/inquiries/${inq.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: e.target.value }),
              });
              onUpdated("Inquiry status updated");
            }}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-slate-50"
          >
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="in_progress">In Progress</option>
            <option value="closed">Closed</option>
          </select>

          <button
            type="button"
            onClick={handleOpenCustomerMail}
            disabled={copyingLetter}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0066FF] text-white text-xs font-semibold hover:bg-[#0A0C10] transition disabled:opacity-60"
          >
            <Mail className="w-3.5 h-3.5" />
            Mail Client &amp; Copy Letter
          </button>

          <button
            type="button"
            onClick={handleCopyLetterOnly}
            disabled={copyingLetter}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white text-[#0A0C10] text-xs font-semibold hover:border-[#0066FF] transition disabled:opacity-60"
          >
            <Copy className="w-3.5 h-3.5 text-[#0066FF]" />
            Copy Letter Image
          </button>

          <a
            href={`mailto:${inq.email}?subject=${encodeURIComponent(
              `Re: Your ${inq.website_type} Inquiry — NEXVORA Web`
            )}`}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white text-[#0A0C10] text-xs font-semibold hover:border-[#0066FF]"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#0066FF]" />
            Mail App
          </a>

          <button
            type="button"
            onClick={async () => {
              if (!confirm("Delete this inquiry?")) return;
              await fetch(`/api/inquiries/${inq.id}`, { method: "DELETE" });
              onUpdated("Inquiry deleted");
            }}
            className="p-2 rounded-xl border border-slate-200 text-slate-400 hover:text-red-600"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Previous Admin Reply Preview */}
      {inq.admin_reply && (
        <div className="rounded-xl bg-blue-50/70 border border-blue-200/70 p-3.5 text-xs text-slate-700">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#0066FF] font-semibold mb-1">
            Sent Reply · {inq.replied_at ? new Date(inq.replied_at).toLocaleString() : ""}
          </div>
          {inq.admin_reply}
        </div>
      )}

      {/* Send Website Notification + Email Reply Box */}
      <form onSubmit={handleSendReply} className="flex flex-col sm:flex-row gap-2.5 pt-2 border-t border-slate-100">
        <input
          type="text"
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          placeholder={`Write a message to ${inq.name} (sends live website notification + email)...`}
          className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-[#0066FF]"
        />
        <button
          type="submit"
          disabled={sending || !replyText.trim()}
          className="px-5 py-2.5 rounded-full bg-[#0066FF] text-white text-xs font-semibold hover:bg-[#0A0C10] disabled:opacity-50 transition shrink-0"
        >
          {sending ? "Sending..." : "Send Notification & Email"}
        </button>
      </form>
    </div>
  );
}

function KpiCard({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: string;
  sub: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-5">
      <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
        {label}
      </div>
      <div
        className={`mt-1 font-display text-3xl font-bold ${
          accent ? "text-[#0066FF]" : "text-[#0A0C10]"
        }`}
      >
        {value}
      </div>
      <div className="mt-1 text-xs text-slate-400">{sub}</div>
    </div>
  );
}

function ProjectFormModal({
  project,
  onClose,
  onSaved,
}: {
  project: Project | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [name, setName] = useState(project?.name || "");
  const [category, setCategory] = useState(project?.category || DEMO_CATEGORIES[0]);
  const [description, setDescription] = useState(project?.description || "");
  const [thumbnailUrl, setThumbnailUrl] = useState(project?.thumbnail_url || "");
  const [videoUrl, setVideoUrl] = useState(project?.video_url || "");
  const [liveUrl, setLiveUrl] = useState(project?.live_url || "https://");
  const [featured, setFeatured] = useState(project?.featured || false);
  const [published, setPublished] = useState(project ? project.published : true);
  const [uploading, setUploading] = useState<"image" | "video" | null>(null);
  const [saving, setSaving] = useState(false);

  const handleUpload = async (file: File, kind: "image" | "video") => {
    setUploading(kind);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("kind", kind);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      if (kind === "image") setThumbnailUrl(data.url);
      else setVideoUrl(data.url);
    } catch (err) {
      alert(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        name,
        category,
        description,
        thumbnail_url: thumbnailUrl,
        video_url: videoUrl || null,
        live_url: liveUrl,
        featured,
        published,
      };
      const url = project
        ? `/api/admin/projects/${project.id}`
        : "/api/admin/projects";
      const method = project ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.error || "Save failed");
      }
      onSaved();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0A0C10]/65 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-display text-lg font-bold">
            {project ? "Edit Website Project" : "Add New Website Project"}
          </h3>
          <button type="button" onClick={onClose} className="p-2 rounded-full hover:bg-slate-100">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono uppercase text-slate-600 mb-1">
                Website Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Maison Velour"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase text-slate-600 mb-1">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              >
                {DEMO_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-slate-600 mb-1">
              Live Website URL *
            </label>
            <input
              type="url"
              required
              value={liveUrl}
              onChange={(e) => setLiveUrl(e.target.value)}
              placeholder="https://example.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-slate-600 mb-1">
              Project Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short luxury summary of the website design and business value..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm resize-none"
            />
          </div>

          {/* Thumbnail upload */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono uppercase text-slate-600 mb-1">
                Thumbnail Image *
              </label>
              <input
                type="text"
                required
                value={thumbnailUrl}
                onChange={(e) => setThumbnailUrl(e.target.value)}
                placeholder="/uploads/... or URL"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs mb-2"
              />
              <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-dashed border-slate-300 text-xs font-semibold text-slate-700 hover:border-[#0066FF] cursor-pointer">
                <Upload className="w-3.5 h-3.5 text-[#0066FF]" />
                {uploading === "image" ? "Uploading..." : "Upload Thumbnail"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleUpload(f, "image");
                  }}
                />
              </label>
            </div>

            {/* Video upload */}
            <div>
              <label className="block text-xs font-mono uppercase text-slate-600 mb-1">
                Demo Video (MP4 / WebM)
              </label>
              <input
                type="text"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="/uploads/... (optional)"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs mb-2"
              />
              <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-dashed border-slate-300 text-xs font-semibold text-slate-700 hover:border-[#0066FF] cursor-pointer">
                <Upload className="w-3.5 h-3.5 text-[#0066FF]" />
                {uploading === "video" ? "Uploading..." : "Upload Demo Video"}
                <input
                  type="file"
                  accept="video/mp4,video/webm,video/quicktime"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleUpload(f, "video");
                  }}
                />
              </label>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="w-4 h-4 accent-[#0066FF]"
              />
              Published on Live Website
            </label>
            <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-4 h-4 accent-[#0066FF]"
              />
              Featured in Cinematic Video Showcase
            </label>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-slate-200 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0A0C10] text-white text-xs font-semibold hover:bg-[#0066FF]"
            >
              {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
              Save Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function PricingEditorCard({
  pkg,
  onSave,
}: {
  pkg: PricingPackage;
  onSave: (p: PricingPackage) => Promise<void>;
}) {
  const [form, setForm] = useState(pkg);
  const [saving, setSaving] = useState(false);

  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-display font-bold text-lg">{form.name}</h3>
        <label className="text-xs flex items-center gap-1.5">
          <input
            type="checkbox"
            checked={form.highlighted}
            onChange={(e) => setForm({ ...form, highlighted: e.target.checked })}
            className="accent-[#0066FF]"
          />
          Popular
        </label>
      </div>

      {[
        ["Package Name", "name"],
        ["Price", "price"],
        ["Billing Note", "billing_note"],
        ["Pages", "pages"],
        ["Responsive Design", "responsive_design"],
        ["Custom Branding", "custom_branding"],
        ["Animations", "animations"],
        ["Hosting Setup", "hosting_setup"],
        ["Delivery Estimate", "delivery_estimate"],
      ].map(([label, field]) => (
        <div key={field}>
          <label className="block text-[10px] font-mono uppercase text-slate-500 mb-1">
            {label}
          </label>
          <input
            type="text"
            value={String(form[field as keyof PricingPackage] || "")}
            onChange={(e) => setForm({ ...form, [field]: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
          />
        </div>
      ))}

      <button
        type="button"
        disabled={saving}
        onClick={async () => {
          setSaving(true);
          await onSave(form);
          setSaving(false);
        }}
        className="w-full mt-2 inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#0A0C10] text-white text-xs font-semibold hover:bg-[#0066FF]"
      >
        {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
        Save Package
      </button>
    </div>
  );
}

function SettingsEditor({
  settings,
  onSave,
}: {
  settings: SiteSettings;
  onSave: (s: SiteSettings) => Promise<void>;
}) {
  const [form, setForm] = useState(settings);
  const [saving, setSaving] = useState(false);
  const [newPass, setNewPass] = useState("");
  const [passMsg, setPassMsg] = useState<string | null>(null);
  const [savingPass, setSavingPass] = useState(false);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingPass(true);
    setPassMsg(null);
    try {
      const res = await fetch("/api/admin/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newPassword: newPass }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not update passcode");
      setNewPass("");
      setPassMsg("Passcode updated successfully!");
    } catch (err) {
      setPassMsg(err instanceof Error ? err.message : "Update failed");
    } finally {
      setSavingPass(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
    <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-5">
      <div>
        <h2 className="font-display text-2xl font-bold">
          Contact &amp; Social Information
        </h2>
        <p className="text-sm text-slate-500">
          Updates the Contact section, floating WhatsApp button, and Footer immediately.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          ["Email Address", "email"],
          ["GitHub Profile URL", "github"],
          ["Instagram URL", "instagram"],
          ["LinkedIn URL", "linkedin"],
          ["X / Twitter URL", "twitter"],
          ["Studio Location", "location"],
          ["Agency Tagline", "agency_tagline"],
        ].map(([label, key]) => (
          <div key={key}>
            <label className="block text-[11px] font-mono uppercase text-slate-500 mb-1">
              {label}
            </label>
            <input
              type="text"
              value={form[key as keyof SiteSettings]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        disabled={saving}
        onClick={async () => {
          setSaving(true);
          await onSave(form);
          setSaving(false);
        }}
        className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#0A0C10] text-white text-sm font-semibold hover:bg-[#0066FF]"
      >
        {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
        Save Contact Settings
      </button>
    </div>

    <form
      onSubmit={handlePasswordChange}
      className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 space-y-4"
    >
      <div>
        <h3 className="font-display text-xl font-bold">
          Change Admin Security Passcode
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Only <span className="font-mono text-[#0066FF]">kaustubh.dev05@gmail.com</span> is allowed to log in.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="password"
          required
          minLength={8}
          value={newPass}
          onChange={(e) => setNewPass(e.target.value)}
          placeholder="Enter new passcode (min 8 characters)"
          className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm"
        />
        <button
          type="submit"
          disabled={savingPass}
          className="px-6 py-2.5 rounded-full bg-[#0066FF] text-white text-xs font-semibold hover:bg-[#0A0C10] transition"
        >
          {savingPass ? "Updating..." : "Update Passcode"}
        </button>
      </div>
      {passMsg && (
        <p className="text-xs font-medium text-emerald-700">{passMsg}</p>
      )}
    </form>
    </div>
  );
}
