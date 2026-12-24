import { NextResponse } from "next/server";
import { getSiteSettings, listPricingPackages, listProjects } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const projects = listProjects(false);
    const pricing = listPricingPackages();
    const settings = getSiteSettings();
    return NextResponse.json({ projects, pricing, settings });
  } catch (err) {
    console.error("Failed to load public data:", err);
    return NextResponse.json(
      { error: "Failed to load site data" },
      { status: 500 }
    );
  }
}
