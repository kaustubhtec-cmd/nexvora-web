import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { addAdminReplyToInquiry } from "@/lib/inquiry-store";

export const dynamic = "force-dynamic";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await req.json();
    const message = String(body.message || "")
      .replace(/[<>]/g, "")
      .trim()
      .slice(0, 2000);

    if (!message) {
      return NextResponse.json(
        { error: "Please write a reply message." },
        { status: 400 }
      );
    }

    const updated = await addAdminReplyToInquiry(id, message);
    if (!updated) {
      return NextResponse.json({ error: "Inquiry not found" }, { status: 404 });
    }

    // Send email notification to the client as well
    let emailSent = false;
    try {
      const ownerEmail = process.env.ADMIN_EMAIL || "kaustubh.dev05@gmail.com";
      const mailRes = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(updated.email)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: `NEXVORA Web Reply — ${updated.website_type}`,
            _replyto: ownerEmail,
            From: "NEXVORA Web Studio",
            Message: message,
            Project_Type: updated.website_type,
            Reply_To: ownerEmail,
          }),
        }
      );
      emailSent = mailRes.ok;
    } catch (err) {
      console.error("Client email notification warning:", err);
    }

    return NextResponse.json({
      inquiry: updated,
      emailSent,
    });
  } catch (err) {
    console.error("Admin reply error:", err);
    return NextResponse.json(
      { error: "Failed to send reply" },
      { status: 500 }
    );
  }
}
