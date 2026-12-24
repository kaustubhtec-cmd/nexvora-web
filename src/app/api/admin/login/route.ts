import { NextRequest, NextResponse } from "next/server";
import { setAdminSessionCookie, signSession, verifyPassword } from "@/lib/auth";
import { findAdminByUsername } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const username = String(body.username || "").trim();
    const password = String(body.password || "");

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required." },
        { status: 400 }
      );
    }

    const admin = findAdminByUsername(username);
    if (!admin || !verifyPassword(password, admin.password_hash)) {
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    const token = signSession({ sub: admin.id, username: admin.username });
    await setAdminSessionCookie(token);
    return NextResponse.json({
      authenticated: true,
      username: admin.username,
    });
  } catch (err) {
    console.error("Admin login error:", err);
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
