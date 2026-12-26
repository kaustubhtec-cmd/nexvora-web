import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  addInquiry,
  isCloudInquiryStoreConfigured,
  listAllInquiries,
} from "@/lib/inquiry-store";

export const dynamic = "force-dynamic";

// Anti-spam rate limiter: max 5 inquiries per IP per 15 minutes
const inquiryRateMap = new Map<string, { count: number; resetAt: number }>();

function sanitize(input: unknown, maxLen: number): string {
  return String(input || "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLen);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const inquiries = await listAllInquiries();
  return NextResponse.json(
    { inquiries, cloudSync: isCloudInquiryStoreConfigured() },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const now = Date.now();
    const entry = inquiryRateMap.get(ip);
    if (entry && entry.resetAt > now && entry.count >= 5) {
      return NextResponse.json(
        { error: "Too many submissions. Please try again in 15 minutes." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const name = sanitize(body.name, 100);
    const email = sanitize(body.email, 120).toLowerCase();
    const whatsapp = sanitize(body.whatsapp, 40);
    const business_name = sanitize(body.business_name, 120);
    const website_type = sanitize(body.website_type, 80);
    const budget_range = sanitize(body.budget_range, 80);
    const requirements = sanitize(body.requirements, 2000);

    if (!name || !email || !website_type) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and website type." },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!entry || entry.resetAt <= now) {
      inquiryRateMap.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
    } else {
      entry.count += 1;
      inquiryRateMap.set(ip, entry);
    }

    const inquiry = await addInquiry({
      name,
      email,
      whatsapp: whatsapp || "Email only",
      business_name: business_name || "Not specified",
      website_type,
      budget_range: budget_range || "Not specified",
      requirements: requirements || "No additional notes provided.",
    });

    // Forward customer inquiry directly to owner's Gmail (kaustubh.dev05@gmail.com)
    // so leads are never lost even on ephemeral serverless cold starts.
    const ownerEmail = process.env.ADMIN_EMAIL || "kaustubh.dev05@gmail.com";
    try {
      await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(ownerEmail)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `New NEXVORA Web Inquiry: ${name} (${website_type})`,
          _replyto: email,
          _template: "table",
          Name: name,
          Email: email,
          Business: inquiry.business_name,
          Website_Type: website_type,
          Budget_Package: inquiry.budget_range,
          Requirements: inquiry.requirements,
          Submitted_At: inquiry.created_at,
        }),
      });
    } catch (mailErr) {
      console.error("Email forwarding notice:", mailErr);
    }

    return NextResponse.json({ inquiry }, { status: 201 });
  } catch (err) {
    console.error("Inquiry submission error:", err);
    return NextResponse.json(
      { error: "Could not save your inquiry. Please try again." },
      { status: 500 }
    );
  }
}
