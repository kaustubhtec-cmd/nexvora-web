import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { createInquiry, listInquiries } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ inquiries: listInquiries() });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const whatsapp = String(body.whatsapp || "").trim();
    const business_name = String(body.business_name || "").trim();
    const website_type = String(body.website_type || "").trim();
    const budget_range = String(body.budget_range || "").trim();
    const requirements = String(body.requirements || "").trim();

    if (!name || !email || !website_type) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and website type." },
        { status: 400 }
      );
    }

    const inquiry = createInquiry({
      name,
      email,
      whatsapp: whatsapp || "Email only",
      business_name: business_name || "Not specified",
      website_type,
      budget_range: budget_range || "Not specified",
      requirements: requirements || "No additional notes provided.",
    });

    return NextResponse.json({ inquiry }, { status: 201 });
  } catch (err) {
    console.error("Inquiry submission error:", err);
    return NextResponse.json(
      { error: "Could not save your inquiry. Please try again." },
      { status: 500 }
    );
  }
}
