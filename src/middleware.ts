import { NextRequest, NextResponse } from "next/server";

const BLOCKED_PROBE_PATHS = [
  "/.env",
  "/.git",
  "/wp-admin",
  "/wp-login",
  "/phpmyadmin",
  "/phpinfo",
  "/config.php",
  "/.htaccess",
];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const lower = pathname.toLowerCase();

  // 1. Block automated vulnerability scanner probes
  if (
    BLOCKED_PROBE_PATHS.some((p) => lower.startsWith(p)) ||
    lower.endsWith(".php") ||
    lower.endsWith(".sql") ||
    lower.endsWith(".bak")
  ) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  // 2. Enforce strict Same-Origin CSRF protection on state-changing Admin APIs
  if (
    pathname.startsWith("/api/admin/") &&
    !["GET", "HEAD", "OPTIONS"].includes(req.method)
  ) {
    const origin = req.headers.get("origin");
    const host = req.headers.get("host");
    if (origin && host) {
      try {
        const originHost = new URL(origin).host;
        if (originHost !== host) {
          return NextResponse.json(
            { error: "CSRF protection: Cross-origin request blocked." },
            { status: 403 }
          );
        }
      } catch {
        return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
