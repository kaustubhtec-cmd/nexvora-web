import { NextRequest, NextResponse } from "next/server";
import {
  ALLOWED_ADMIN_EMAIL,
  checkRateLimit,
  clearFailedAttempts,
  recordFailedAttempt,
  setAdminSessionCookie,
  signSession,
  verifyPassword,
} from "@/lib/auth";
import { findAdminByUsername } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    if (process.env.ADMIN_GOOGLE_ONLY === "true") {
      return NextResponse.json(
        { error: "Password login is disabled. Please sign in with your authorized Google account." },
        { status: 403 }
      );
    }

    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const rate = checkRateLimit(ip);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Too many failed attempts. Locked for ${Math.ceil(
            (rate.retryAfterSec || 60) / 60
          )} minute(s).`,
        },
        { status: 429 }
      );
    }

    const body = await req.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json(
        { error: "Authorized owner email and security passcode are required." },
        { status: 400 }
      );
    }

    // Strict email allowlist: only kaustubh.dev05@gmail.com
    if (email !== ALLOWED_ADMIN_EMAIL) {
      recordFailedAttempt(ip);
      return NextResponse.json(
        { error: "Access Denied: Unauthorized account." },
        { status: 403 }
      );
    }

    const envPass = process.env.ADMIN_PASSWORD;
    let valid = false;
    if (envPass) {
      valid = password === envPass;
    } else {
      const admin = findAdminByUsername("admin");
      valid = Boolean(admin && verifyPassword(password, admin.password_hash));
    }

    if (!valid) {
      recordFailedAttempt(ip);
      return NextResponse.json(
        { error: "Invalid security passcode." },
        { status: 401 }
      );
    }

    clearFailedAttempts(ip);
    const token = signSession({
      sub: "owner-verified",
      username: email,
      email,
      provider: "owner_key",
    });
    await setAdminSessionCookie(token);
    return NextResponse.json({
      authenticated: true,
      username: email,
    });
  } catch (err) {
    console.error("Admin login error:", err);
    return NextResponse.json({ error: "Verification failed" }, { status: 500 });
  }
}
