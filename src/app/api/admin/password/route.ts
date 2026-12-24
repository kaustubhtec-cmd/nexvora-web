import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { updateAdminPassword } from "@/lib/db";

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const newPassword = String(body.newPassword || "").trim();
    if (newPassword.length < 8) {
      return NextResponse.json(
        { error: "Passcode must be at least 8 characters long." },
        { status: 400 }
      );
    }
    updateAdminPassword(newPassword);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Password update error:", err);
    return NextResponse.json(
      { error: "Failed to update passcode." },
      { status: 500 }
    );
  }
}
