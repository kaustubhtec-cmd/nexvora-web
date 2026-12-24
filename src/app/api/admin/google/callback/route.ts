import { NextRequest, NextResponse } from "next/server";
import {
  ALLOWED_ADMIN_EMAIL,
  consumeOAuthStateCookie,
  setAdminSessionCookie,
  signSession,
} from "@/lib/auth";

export async function GET(req: NextRequest) {
  const origin = req.nextUrl.origin;
  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  const expectedState = await consumeOAuthStateCookie();

  if (!code || !state || !expectedState || state !== expectedState) {
    return NextResponse.redirect(
      `${origin}/admin?error=${encodeURIComponent("Invalid or expired Google verification state.")}`
    );
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return NextResponse.redirect(
      `${origin}/admin?error=${encodeURIComponent("Google OAuth credentials missing on server.")}`
    );
  }

  try {
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: `${origin}/api/admin/google/callback`,
        grant_type: "authorization_code",
      }),
    });

    const tokenData = (await tokenRes.json()) as { access_token?: string };
    if (!tokenRes.ok || !tokenData.access_token) {
      throw new Error("Token exchange failed");
    }

    const userRes = await fetch(
      "https://www.googleapis.com/oauth2/v3/userinfo",
      {
        headers: { Authorization: `Bearer ${tokenData.access_token}` },
      }
    );
    const profile = (await userRes.json()) as {
      sub?: string;
      email?: string;
      email_verified?: boolean;
      name?: string;
    };

    // STRICT OWNER-ONLY ALLOWLIST CHECK
    if (
      !profile.email ||
      !profile.email_verified ||
      profile.email.toLowerCase() !== ALLOWED_ADMIN_EMAIL
    ) {
      return NextResponse.redirect(
        `${origin}/admin?error=${encodeURIComponent(
          "Access Denied: Only the authorized owner Google account can access this Admin Dashboard."
        )}`
      );
    }

    const sessionToken = signSession({
      sub: profile.sub || "google-owner",
      username: profile.name || profile.email,
      email: profile.email.toLowerCase(),
      provider: "google",
    });

    await setAdminSessionCookie(sessionToken);
    return NextResponse.redirect(`${origin}/admin`);
  } catch (err) {
    console.error("Google OAuth error:", err);
    return NextResponse.redirect(
      `${origin}/admin?error=${encodeURIComponent("Google sign-in failed. Please try again.")}`
    );
  }
}
