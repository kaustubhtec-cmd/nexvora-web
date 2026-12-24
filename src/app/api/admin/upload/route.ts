import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";

const ALLOWED_IMAGE_EXT = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif"]);
const ALLOWED_VIDEO_EXT = new Set([".mp4", ".webm", ".mov"]);

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const kind = String(formData.get("kind") || "image");

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const ext = path.extname(file.name).toLowerCase() || (kind === "video" ? ".mp4" : ".png");
    const allowed = kind === "video" ? ALLOWED_VIDEO_EXT : ALLOWED_IMAGE_EXT;
    if (!allowed.has(ext)) {
      return NextResponse.json(
        { error: `Unsupported file type: ${ext}` },
        { status: 400 }
      );
    }

    const maxBytes = kind === "video" ? 50 * 1024 * 1024 : 10 * 1024 * 1024;
    if (file.size > maxBytes) {
      return NextResponse.json(
        { error: `File too large. Max ${kind === "video" ? "50MB" : "10MB"}.` },
        { status: 413 }
      );
    }

    const mime = (file.type || "").toLowerCase();
    if (kind === "video" && mime && !mime.startsWith("video/")) {
      return NextResponse.json({ error: "Invalid video MIME type" }, { status: 400 });
    }
    if (kind !== "video" && mime && (!mime.startsWith("image/") || mime.includes("svg"))) {
      return NextResponse.json({ error: "Invalid image MIME type" }, { status: 400 });
    }

    const uploadsDir = process.env.VERCEL
      ? path.join("/tmp", "nexvora-uploads")
      : path.join(process.cwd(), "public", "uploads");
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const filename = `${kind}-${Date.now()}-${crypto.randomBytes(4).toString("hex")}${ext}`;
    const dest = path.join(uploadsDir, filename);
    const arrayBuffer = await file.arrayBuffer();
    fs.writeFileSync(dest, Buffer.from(arrayBuffer));

    return NextResponse.json({ url: `/uploads/${filename}` }, { status: 201 });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "File upload failed" }, { status: 500 });
  }
}
