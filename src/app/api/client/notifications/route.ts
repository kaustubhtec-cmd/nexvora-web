import { NextRequest, NextResponse } from "next/server";
import { getClientNotifications } from "@/lib/inquiry-store";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const email = String(req.nextUrl.searchParams.get("email") || "")
    .trim()
    .toLowerCase();

  if (!email || !email.includes("@")) {
    return NextResponse.json({ notifications: [] });
  }

  const notifications = await getClientNotifications(email);
  return NextResponse.json(
    { notifications },
    { headers: { "Cache-Control": "no-store" } }
  );
}
