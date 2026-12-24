import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { createProject, listProjects } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ projects: listProjects(true) });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const category = String(body.category || "").trim();
    const description = String(body.description || "").trim();
    const thumbnail_url = String(body.thumbnail_url || "").trim();
    const video_url = body.video_url ? String(body.video_url).trim() : null;
    const live_url = String(body.live_url || "").trim();

    if (!name || !category || !thumbnail_url || !live_url) {
      return NextResponse.json(
        { error: "Name, category, thumbnail, and live URL are required." },
        { status: 400 }
      );
    }

    if (!/^https?:\/\//i.test(live_url)) {
      return NextResponse.json(
        { error: "Live URL must start with https:// or http://" },
        { status: 400 }
      );
    }

    const project = createProject({
      name,
      category,
      description: description || "Custom-engineered digital experience by NEXVORA Web.",
      thumbnail_url,
      video_url,
      live_url,
      featured: Boolean(body.featured),
      published: body.published !== false,
      accent_color: String(body.accent_color || "#0066FF"),
      metrics: body.metrics || {
        performance: "99/100",
        conversion: "+45% Leads",
        stack: "Next.js",
      },
      sort_order: Number(body.sort_order ?? 50),
    });

    return NextResponse.json({ project }, { status: 201 });
  } catch (err) {
    console.error("Create project error:", err);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}
