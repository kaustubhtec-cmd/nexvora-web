import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import { hashPassword } from "./auth";
import type { Inquiry, PricingPackage, Project, SiteSettings } from "./types";

import os from "node:os";

const DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), "nexvora-data")
  : path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "nexvora.db");

let dbInstance: DatabaseSync | null = null;

function getDb(): DatabaseSync {
  if (dbInstance) return dbInstance;
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const db = new DatabaseSync(DB_PATH);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA foreign_keys = ON;");

  db.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      thumbnail_url TEXT NOT NULL,
      video_url TEXT,
      live_url TEXT NOT NULL,
      featured INTEGER DEFAULT 0,
      published INTEGER DEFAULT 1,
      accent_color TEXT DEFAULT '#0066FF',
      metrics TEXT DEFAULT '{}',
      sort_order INTEGER DEFAULT 0,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS pricing_packages (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      tagline TEXT NOT NULL,
      price TEXT NOT NULL,
      billing_note TEXT NOT NULL,
      pages TEXT NOT NULL,
      responsive_design TEXT NOT NULL,
      custom_branding TEXT NOT NULL,
      animations TEXT NOT NULL,
      hosting_setup TEXT NOT NULL,
      delivery_estimate TEXT NOT NULL,
      features TEXT NOT NULL,
      highlighted INTEGER DEFAULT 0,
      sort_order INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      whatsapp TEXT NOT NULL,
      business_name TEXT NOT NULL,
      website_type TEXT NOT NULL,
      budget_range TEXT NOT NULL,
      requirements TEXT NOT NULL,
      status TEXT DEFAULT 'new',
      admin_reply TEXT,
      replied_at TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS admin_users (
      id TEXT PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);

  try {
    db.exec("ALTER TABLE inquiries ADD COLUMN admin_reply TEXT;");
  } catch {}
  try {
    db.exec("ALTER TABLE inquiries ADD COLUMN replied_at TEXT;");
  } catch {}

  seedInitialData(db);
  dbInstance = db;
  return db;
}

function seedInitialData(db: DatabaseSync) {
  const adminCount = db
    .prepare("SELECT COUNT(*) as count FROM admin_users")
    .get() as { count: number };

  if (adminCount.count === 0) {
    const username = process.env.ADMIN_USERNAME || "admin";
    const password = process.env.ADMIN_PASSWORD || "Nexvora@2026#K";
    db.prepare(
      "INSERT INTO admin_users (id, username, password_hash, created_at) VALUES (?, ?, ?, ?)"
    ).run(
      crypto.randomUUID(),
      username,
      hashPassword(password),
      new Date().toISOString()
    );
  }

  const settingsCount = db
    .prepare("SELECT COUNT(*) as count FROM site_settings")
    .get() as { count: number };

  if (settingsCount.count === 0) {
    const defaults: Record<keyof SiteSettings, string> = {
      email: "kaustubh.dev05@gmail.com",
      github: "https://github.com/kaustubhtec-cmd",
      instagram: "https://instagram.com/nexvora.web",
      linkedin: "https://linkedin.com/company/nexvora-web",
      twitter: "https://x.com/nexvoraweb",
      location: "Global Remote Studio",
      agency_tagline: "Build Beyond Digital",
    };
    const insertSetting = db.prepare(
      "INSERT INTO site_settings (key, value) VALUES (?, ?)"
    );
    for (const [k, v] of Object.entries(defaults)) {
      insertSetting.run(k, v);
    }
  }

  const pricingCount = db
    .prepare("SELECT COUNT(*) as count FROM pricing_packages")
    .get() as { count: number };

  if (pricingCount.count === 0) {
    const packages = [
      {
        id: "starter-10k",
        name: "Basic Starter",
        tagline: "Simple, clean starter website to get your business online quickly.",
        price: "₹10,000",
        billing_note: "$120 USD · Starting Price",
        pages: "1 – 3 Essential Pages",
        responsive_design: "Mobile & Desktop Ready",
        custom_branding: "Clean Layout + Logo & Brand Colors",
        animations: "Basic Smooth Hover Effects",
        hosting_setup: "Standard SSL + Live Deployment",
        delivery_estimate: "3 – 5 Days",
        features: [
          "Clean starter business / portfolio site",
          "Contact inquiry form included",
          "Mobile-friendly responsive layout",
          "15 Days Basic Post-Launch Support",
        ],
        highlighted: 0,
        sort_order: 1,
      },
      {
        id: "simple-website",
        name: "Growth Website",
        tagline: "Richer custom UI/UX, more pages & smooth animations — a clear step up from Starter.",
        price: "₹25,000",
        billing_note: "$157.58 USD · Better UI/UX",
        pages: "Up to 6 Custom Pages",
        responsive_design: "Mobile, Tablet & Desktop Optimized",
        custom_branding: "Custom Brand UI System & Typography",
        animations: "Smooth Scroll & Interactive Transitions",
        hosting_setup: "Domain + SSL + High-Speed Edge CDN",
        delivery_estimate: "5 – 7 Days",
        features: [
          "Everything in ₹10,000 + upgraded UI/UX",
          "Interactive gallery & custom lead forms",
          "Full SEO & 95+ speed optimization",
          "30 Days Post-Launch Support",
        ],
        highlighted: 0,
        sort_order: 2,
      },
      {
        id: "effects-animation",
        name: "Animation & UI/UX",
        tagline: "Our #1 most selling package — enhanced UI/UX design with smooth interactive effects & animations.",
        price: "₹45,000",
        billing_note: "$283.64 USD · Most Selling",
        pages: "Up to 8 Custom Pages",
        responsive_design: "Fluid Multi-Device Responsive UX",
        custom_branding: "Tailored UI/UX Visual System",
        animations: "Smooth Effects & Scroll Animations",
        hosting_setup: "Managed Cloud Hosting + SSL",
        delivery_estimate: "1 Week",
        features: [
          "Interactive product / demo gallery",
          "Custom micro-interactions & motion",
          "Technical SEO & Speed Optimization",
          "Direct Inquiry & Admin Lead Alerts",
        ],
        highlighted: 1,
        sort_order: 3,
      },
      {
        id: "professional-website",
        name: "Professional Website",
        tagline: "High-converting professional flagship built for growing businesses.",
        price: "₹65,000",
        billing_note: "$409.71 USD · Business Flagship",
        pages: "Up to 12 Custom Pages + Admin",
        responsive_design: "Bespoke Adaptive UX Across Devices",
        custom_branding: "Complete Brand UI Kit & Art Direction",
        animations: "Cinematic Motion & Interactive Cards",
        hosting_setup: "Managed Edge Hosting + Analytics",
        delivery_estimate: "1 Week",
        features: [
          "Private Admin Dashboard Included",
          "Database Lead & Inquiry Manager",
          "Advanced SEO & Conversion Funnels",
          "60 Days Priority Support",
        ],
        highlighted: 0,
        sort_order: 4,
      },
      {
        id: "premium-luxury-uiux",
        name: "Premium High-End UI/UX",
        tagline: "Ultra-luxury, bespoke UI/UX design & custom full-stack engineering.",
        price: "₹1,00,000",
        billing_note: "$630.32 USD · Flagship Tier",
        pages: "Unlimited Pages & Custom Web App",
        responsive_design: "Device-Tailored Flagship Experience",
        custom_branding: "Signature International Art Direction",
        animations: "Awwwards-Grade 3D & Scroll Cinema",
        hosting_setup: "Enterprise Edge Infrastructure + CI/CD",
        delivery_estimate: "1 Week",
        features: [
          "Full-Stack Custom Dashboard & DB",
          "E-commerce / Booking / Custom Engine",
          "Dedicated Senior Design & Dev Pod",
          "90 Days Concierge Maintenance",
        ],
        highlighted: 0,
        sort_order: 5,
      },
    ];

    const stmt = db.prepare(`
      INSERT INTO pricing_packages (
        id, name, tagline, price, billing_note, pages, responsive_design,
        custom_branding, animations, hosting_setup, delivery_estimate,
        features, highlighted, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const p of packages) {
      stmt.run(
        p.id,
        p.name,
        p.tagline,
        p.price,
        p.billing_note,
        p.pages,
        p.responsive_design,
        p.custom_branding,
        p.animations,
        p.hosting_setup,
        p.delivery_estimate,
        JSON.stringify(p.features),
        p.highlighted,
        p.sort_order
      );
    }
  } else {
    // Ensure existing databases also receive the ₹10,000 starter tier, upgraded ₹25,000 tier, and ₹45,000 Most Selling highlight
    const has10k = db
      .prepare("SELECT id FROM pricing_packages WHERE id = 'starter-10k'")
      .get();
    if (!has10k) {
      db.prepare(
        `INSERT INTO pricing_packages (
          id, name, tagline, price, billing_note, pages, responsive_design,
          custom_branding, animations, hosting_setup, delivery_estimate,
          features, highlighted, sort_order
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      ).run(
        "starter-10k",
        "Basic Starter",
        "Simple, clean starter website to get your business online quickly.",
        "₹10,000",
        "$120 USD · Starting Price",
        "1 – 3 Essential Pages",
        "Mobile & Desktop Ready",
        "Clean Layout + Logo & Brand Colors",
        "Basic Smooth Hover Effects",
        "Standard SSL + Live Deployment",
        "3 – 5 Days",
        JSON.stringify([
          "Clean starter business / portfolio site",
          "Contact inquiry form included",
          "Mobile-friendly responsive layout",
          "15 Days Basic Post-Launch Support",
        ]),
        0,
        1
      );
      db.prepare(
        `UPDATE pricing_packages SET
          name = 'Growth Website',
          tagline = 'Richer custom UI/UX, more pages & smooth animations — a clear step up from Starter.',
          billing_note = '$157.58 USD · Better UI/UX',
          pages = 'Up to 6 Custom Pages',
          responsive_design = 'Mobile, Tablet & Desktop Optimized',
          custom_branding = 'Custom Brand UI System & Typography',
          animations = 'Smooth Scroll & Interactive Transitions',
          hosting_setup = 'Domain + SSL + High-Speed Edge CDN',
          delivery_estimate = '5 – 7 Days',
          features = ?,
          highlighted = 0,
          sort_order = 2
        WHERE id = 'simple-website'`
      ).run(
        JSON.stringify([
          "Everything in ₹10,000 + upgraded UI/UX",
          "Interactive gallery & custom lead forms",
          "Full SEO & 95+ speed optimization",
          "30 Days Post-Launch Support",
        ])
      );
      db.prepare(
        `UPDATE pricing_packages SET
          tagline = 'Our #1 most selling package — enhanced UI/UX design with smooth interactive effects & animations.',
          billing_note = '$283.64 USD · Most Selling',
          delivery_estimate = '1 Week',
          highlighted = 1,
          sort_order = 3
        WHERE id = 'effects-animation'`
      ).run();
      db.prepare(
        `UPDATE pricing_packages SET
          billing_note = '$409.71 USD · Business Flagship',
          highlighted = 0,
          sort_order = 4
        WHERE id = 'professional-website'`
      ).run();
      db.prepare(
        `UPDATE pricing_packages SET highlighted = 0, sort_order = 5 WHERE id = 'premium-luxury-uiux'`
      ).run();
    }
  }

  const projectCount = db
    .prepare("SELECT COUNT(*) as count FROM projects")
    .get() as { count: number };

  if (projectCount.count === 0) {
    const now = new Date().toISOString();
    const seedProjects = [
      {
        id: "crownzair-fashion",
        name: "Crownzair Fashion",
        category: "Fashion and Clothing Store",
        description:
          "Luxury streetwear & contemporary fashion storefront engineered with bold lookbook layouts, smooth transitions, and conversion-first shopping.",
        thumbnail_url: "/assets/demos/crownzair.png",
        video_url: null,
        live_url: "https://crownzair-fashion-c5pr.vercel.app/",
        featured: 1,
        published: 1,
        accent_color: "#0A0C10",
        metrics: { performance: "99/100", conversion: "Live Store", stack: "Next.js · Vercel" },
        sort_order: 1,
      },
      {
        id: "aurepetalia-parfums",
        name: "Aurepetalia Parfums",
        category: "E-commerce Store",
        description:
          "Haute perfumery digital boutique crafted with editorial luxury visuals, sensory product storytelling, and refined checkout UX.",
        thumbnail_url: "/assets/demos/aurepetalia.png",
        video_url: null,
        live_url: "https://aurepetalia-parfums.vercel.app/",
        featured: 1,
        published: 1,
        accent_color: "#B45309",
        metrics: { performance: "98/100", conversion: "Live Store", stack: "Next.js · Vercel" },
        sort_order: 2,
      },
      {
        id: "kesari-fashion",
        name: "Kesari Fashion",
        category: "Fashion and Clothing Store",
        description:
          "Heritage & modern couture fashion showroom with rich visual curation, responsive collections, and effortless mobile browsing.",
        thumbnail_url: "/assets/demos/kesari.png",
        video_url: null,
        live_url: "https://kesari-fashion.vercel.app/",
        featured: 1,
        published: 1,
        accent_color: "#0066FF",
        metrics: { performance: "99/100", conversion: "Live Store", stack: "Next.js · Vercel" },
        sort_order: 3,
      },
      {
        id: "aetheris-university",
        name: "Aetheris University",
        category: "University & Education",
        description:
          "Flagship academic & university portal featuring interactive degree tabs (/Bachelor /Masters /PhD), radial hover cards, faculty showcase, and admissions.",
        thumbnail_url: "/assets/demos/aetheris.png",
        video_url: null,
        live_url: "https://aetherisuniversity.vercel.app/",
        featured: 1,
        published: 1,
        accent_color: "#8E1128",
        metrics: { performance: "100/100", conversion: "Live Demo", stack: "Custom UI/UX" },
        sort_order: 4,
      },
      {
        id: "nexvora-builders",
        name: "NEXVORA Builders & Infra",
        category: "Real Estate & Construction",
        description:
          "Architectural construction & infrastructure showcase for residential societies, corporate offices, schools, and colleges with live interactive project filters.",
        thumbnail_url: "/assets/demos/nexvora-builders.png",
        video_url: null,
        live_url: "https://nexvorabuilders.vercel.app/",
        featured: 1,
        published: 1,
        accent_color: "#D4A373",
        metrics: { performance: "100/100", conversion: "Live Demo", stack: "Custom UI/UX" },
        sort_order: 5,
      },
    ];

    const stmt = db.prepare(`
      INSERT INTO projects (
        id, name, category, description, thumbnail_url, video_url, live_url,
        featured, published, accent_color, metrics, sort_order, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const p of seedProjects) {
      stmt.run(
        p.id,
        p.name,
        p.category,
        p.description,
        p.thumbnail_url,
        p.video_url,
        p.live_url,
        p.featured,
        p.published,
        p.accent_color,
        JSON.stringify(p.metrics),
        p.sort_order,
        now
      );
    }
  }
}

function mapProject(row: Record<string, unknown>): Project {
  let metrics = {};
  try {
    metrics = JSON.parse(String(row.metrics || "{}"));
  } catch {
    metrics = {};
  }
  return {
    id: String(row.id),
    name: String(row.name),
    category: String(row.category),
    description: String(row.description),
    thumbnail_url: String(row.thumbnail_url),
    video_url: row.video_url ? String(row.video_url) : null,
    live_url: String(row.live_url),
    featured: Boolean(row.featured),
    published: Boolean(row.published),
    accent_color: String(row.accent_color || "#0066FF"),
    metrics,
    sort_order: Number(row.sort_order || 0),
    created_at: String(row.created_at),
  };
}

function mapPricing(row: Record<string, unknown>): PricingPackage {
  let features: string[] = [];
  try {
    features = JSON.parse(String(row.features || "[]"));
  } catch {
    features = [];
  }
  return {
    id: String(row.id),
    name: String(row.name),
    tagline: String(row.tagline),
    price: String(row.price),
    billing_note: String(row.billing_note),
    pages: String(row.pages),
    responsive_design: String(row.responsive_design),
    custom_branding: String(row.custom_branding),
    animations: String(row.animations),
    hosting_setup: String(row.hosting_setup),
    delivery_estimate: String(row.delivery_estimate),
    features,
    highlighted: Boolean(row.highlighted),
    sort_order: Number(row.sort_order || 0),
  };
}

export function listProjects(includeUnpublished = false): Project[] {
  const db = getDb();
  const sql = includeUnpublished
    ? "SELECT * FROM projects ORDER BY sort_order ASC, created_at DESC"
    : "SELECT * FROM projects WHERE published = 1 ORDER BY sort_order ASC, created_at DESC";
  const rows = db.prepare(sql).all() as Record<string, unknown>[];
  return rows.map(mapProject);
}

export function getProjectById(id: string): Project | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM projects WHERE id = ?")
    .get(id) as Record<string, unknown> | undefined;
  return row ? mapProject(row) : null;
}

export function createProject(input: Omit<Project, "id" | "created_at">): Project {
  const db = getDb();
  const id = crypto.randomUUID();
  const created_at = new Date().toISOString();
  db.prepare(`
    INSERT INTO projects (
      id, name, category, description, thumbnail_url, video_url, live_url,
      featured, published, accent_color, metrics, sort_order, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    input.name,
    input.category,
    input.description,
    input.thumbnail_url,
    input.video_url || null,
    input.live_url,
    input.featured ? 1 : 0,
    input.published ? 1 : 0,
    input.accent_color || "#0066FF",
    JSON.stringify(input.metrics || {}),
    input.sort_order ?? 100,
    created_at
  );
  const row = db.prepare("SELECT * FROM projects WHERE id = ?").get(id) as Record<string, unknown>;
  return mapProject(row);
}

export function updateProject(id: string, input: Partial<Omit<Project, "id" | "created_at">>): Project | null {
  const db = getDb();
  const existing = db.prepare("SELECT * FROM projects WHERE id = ?").get(id) as Record<string, unknown> | undefined;
  if (!existing) return null;
  const current = mapProject(existing);
  const merged = { ...current, ...input };
  db.prepare(`
    UPDATE projects SET
      name = ?, category = ?, description = ?, thumbnail_url = ?, video_url = ?,
      live_url = ?, featured = ?, published = ?, accent_color = ?, metrics = ?, sort_order = ?
    WHERE id = ?
  `).run(
    merged.name,
    merged.category,
    merged.description,
    merged.thumbnail_url,
    merged.video_url || null,
    merged.live_url,
    merged.featured ? 1 : 0,
    merged.published ? 1 : 0,
    merged.accent_color,
    JSON.stringify(merged.metrics || {}),
    merged.sort_order,
    id
  );
  const updated = db.prepare("SELECT * FROM projects WHERE id = ?").get(id) as Record<string, unknown>;
  return mapProject(updated);
}

export function deleteProject(id: string): boolean {
  const db = getDb();
  const res = db.prepare("DELETE FROM projects WHERE id = ?").run(id);
  return Number(res.changes) > 0;
}

export function listPricingPackages(): PricingPackage[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM pricing_packages ORDER BY sort_order ASC")
    .all() as Record<string, unknown>[];
  return rows.map(mapPricing);
}

export function updatePricingPackage(
  id: string,
  input: Partial<Omit<PricingPackage, "id">>
): PricingPackage | null {
  const db = getDb();
  const existing = db
    .prepare("SELECT * FROM pricing_packages WHERE id = ?")
    .get(id) as Record<string, unknown> | undefined;
  if (!existing) return null;
  const current = mapPricing(existing);
  const merged = { ...current, ...input };
  db.prepare(`
    UPDATE pricing_packages SET
      name = ?, tagline = ?, price = ?, billing_note = ?, pages = ?,
      responsive_design = ?, custom_branding = ?, animations = ?,
      hosting_setup = ?, delivery_estimate = ?, features = ?,
      highlighted = ?, sort_order = ?
    WHERE id = ?
  `).run(
    merged.name,
    merged.tagline,
    merged.price,
    merged.billing_note,
    merged.pages,
    merged.responsive_design,
    merged.custom_branding,
    merged.animations,
    merged.hosting_setup,
    merged.delivery_estimate,
    JSON.stringify(merged.features),
    merged.highlighted ? 1 : 0,
    merged.sort_order,
    id
  );
  const updated = db
    .prepare("SELECT * FROM pricing_packages WHERE id = ?")
    .get(id) as Record<string, unknown>;
  return mapPricing(updated);
}

export function createInquiry(
  input: Omit<Inquiry, "id" | "status" | "created_at">
): Inquiry {
  const db = getDb();
  const id = crypto.randomUUID();
  const created_at = new Date().toISOString();
  db.prepare(`
    INSERT INTO inquiries (
      id, name, email, whatsapp, business_name, website_type,
      budget_range, requirements, status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'new', ?)
  `).run(
    id,
    input.name,
    input.email,
    input.whatsapp,
    input.business_name,
    input.website_type,
    input.budget_range,
    input.requirements,
    created_at
  );
  return {
    id,
    ...input,
    status: "new",
    created_at,
  };
}

export function listInquiries(): Inquiry[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM inquiries ORDER BY created_at DESC")
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    name: String(r.name),
    email: String(r.email),
    whatsapp: String(r.whatsapp),
    business_name: String(r.business_name),
    website_type: String(r.website_type),
    budget_range: String(r.budget_range),
    requirements: String(r.requirements),
    status: String(r.status) as Inquiry["status"],
    admin_reply: r.admin_reply ? String(r.admin_reply) : null,
    replied_at: r.replied_at ? String(r.replied_at) : null,
    created_at: String(r.created_at),
  }));
}

export function replyToInquiry(id: string, replyMessage: string): Inquiry | null {
  const db = getDb();
  const existing = db
    .prepare("SELECT * FROM inquiries WHERE id = ?")
    .get(id) as Record<string, unknown> | undefined;
  if (!existing) return null;
  const repliedAt = new Date().toISOString();
  db.prepare(
    "UPDATE inquiries SET admin_reply = ?, replied_at = ?, status = 'contacted' WHERE id = ?"
  ).run(replyMessage, repliedAt, id);
  const updated = db
    .prepare("SELECT * FROM inquiries WHERE id = ?")
    .get(id) as Record<string, unknown>;
  return {
    id: String(updated.id),
    name: String(updated.name),
    email: String(updated.email),
    whatsapp: String(updated.whatsapp),
    business_name: String(updated.business_name),
    website_type: String(updated.website_type),
    budget_range: String(updated.budget_range),
    requirements: String(updated.requirements),
    status: String(updated.status) as Inquiry["status"],
    admin_reply: updated.admin_reply ? String(updated.admin_reply) : null,
    replied_at: updated.replied_at ? String(updated.replied_at) : null,
    created_at: String(updated.created_at),
  };
}

export function listClientNotificationsByEmail(email: string): {
  id: string;
  website_type: string;
  admin_reply: string;
  replied_at: string;
}[] {
  const db = getDb();
  const rows = db
    .prepare(
      "SELECT id, website_type, admin_reply, replied_at FROM inquiries WHERE LOWER(email) = LOWER(?) AND admin_reply IS NOT NULL ORDER BY replied_at DESC"
    )
    .all(email.trim()) as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    website_type: String(r.website_type),
    admin_reply: String(r.admin_reply),
    replied_at: String(r.replied_at),
  }));
}

export function updateInquiryStatus(
  id: string,
  status: Inquiry["status"]
): boolean {
  const db = getDb();
  const res = db
    .prepare("UPDATE inquiries SET status = ? WHERE id = ?")
    .run(status, id);
  return Number(res.changes) > 0;
}

export function deleteInquiry(id: string): boolean {
  const db = getDb();
  const res = db.prepare("DELETE FROM inquiries WHERE id = ?").run(id);
  return Number(res.changes) > 0;
}

export function getSiteSettings(): SiteSettings {
  const db = getDb();
  const rows = db.prepare("SELECT key, value FROM site_settings").all() as {
    key: string;
    value: string;
  }[];
  const map: Record<string, string> = {};
  for (const r of rows) map[r.key] = r.value;
  return {
    email: map.email || "kaustubh.dev05@gmail.com",
    github: map.github || "https://github.com/kaustubhtec-cmd",
    instagram: map.instagram || "https://instagram.com/nexvora.web",
    linkedin: map.linkedin || "https://linkedin.com/company/nexvora-web",
    twitter: map.twitter || "https://x.com/nexvoraweb",
    location: map.location || "Global Remote Studio",
    agency_tagline: map.agency_tagline || "Build Beyond Digital",
  };
}

export function updateSiteSettings(partial: Partial<SiteSettings>): SiteSettings {
  const db = getDb();
  const upsert = db.prepare(
    "INSERT INTO site_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
  );
  for (const [k, v] of Object.entries(partial)) {
    if (typeof v === "string") {
      upsert.run(k, v);
    }
  }
  return getSiteSettings();
}

export function findAdminByUsername(username: string): {
  id: string;
  username: string;
  password_hash: string;
} | null {
  const db = getDb();
  const row = db
    .prepare("SELECT id, username, password_hash FROM admin_users WHERE username = ?")
    .get(username) as
    | { id: string; username: string; password_hash: string }
    | undefined;
  return row || null;
}

export function updateAdminPassword(newPassword: string): void {
  const db = getDb();
  const hash = hashPassword(newPassword);
  db.prepare("UPDATE admin_users SET password_hash = ? WHERE username = 'admin'").run(
    hash
  );
}
