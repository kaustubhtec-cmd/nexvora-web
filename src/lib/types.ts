export const DEMO_CATEGORIES = [
  "Fashion and Clothing Store",
  "E-commerce Store",
  "University & Education",
  "Real Estate & Construction",
  "Personal Portfolio",
  "Corporate Business",
  "Startup Landing Page",
  "Creative Agency",
] as const;

export type DemoCategory = (typeof DEMO_CATEGORIES)[number];

export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  thumbnail_url: string;
  video_url: string | null;
  live_url: string;
  featured: boolean;
  published: boolean;
  accent_color: string;
  metrics: {
    performance?: string;
    conversion?: string;
    stack?: string;
  };
  sort_order: number;
  created_at: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  tagline: string;
  price: string;
  billing_note: string;
  pages: string;
  responsive_design: string;
  custom_branding: string;
  animations: string;
  hosting_setup: string;
  delivery_estimate: string;
  features: string[];
  highlighted: boolean;
  sort_order: number;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  business_name: string;
  website_type: string;
  budget_range: string;
  requirements: string;
  status: "new" | "contacted" | "in_progress" | "closed";
  admin_reply?: string | null;
  replied_at?: string | null;
  created_at: string;
}

export interface SiteSettings {
  email: string;
  github: string;
  instagram: string;
  linkedin: string;
  twitter: string;
  location: string;
  agency_tagline: string;
}
