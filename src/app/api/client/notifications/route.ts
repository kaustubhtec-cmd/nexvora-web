import { NextRequest, NextResponse } from "next/server";
import { listClientNotificationsByEmail } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const email = String(req.nextUrl.searchParams.get("email") || "")
    .trim()
    .toLowerCase();

  if (!email || !email.includes("@")) {
    return NextResponse.json({ notifications: [] });
  }

  const notifications = listClientNotificationsByEmail(email);
  return NextResponse.json({ notifications });
}
