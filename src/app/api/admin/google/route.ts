import { NextRequest, NextResponse } from "next/server";
import { ALLOWED_ADMIN_EMAIL, createOAuthStateCookie } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const origin = req.nextUrl.origin;

  if (!clientId) {
    return NextResponse.redirect(
      `${origin}/admin?error=${encodeURIComponent(
        "Google OAuth is not configured yet. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in Vercel Environment Variables."
      )}`
    );
  }

  const state = await createOAuthStateCookie();
  const redirectUri = `${origin}/api/admin/google/callback`;

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "openid email profile",
    state,
    prompt: "select_account",
    login_hint: ALLOWED_ADMIN_EMAIL,
  });

  return NextResponse.redirect(
    `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`
  );
}
