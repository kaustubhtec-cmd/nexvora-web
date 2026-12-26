export interface InquiryLetterData {
  name: string;
  email: string;
  businessName: string;
  websiteType: string;
  budgetRange: string;
  requirements: string;
  toEmail: string;
  createdAt?: string;
  mode?: "client_to_admin" | "admin_to_client";
  adminReply?: string;
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const paragraphs = text.replace(/\r/g, "").split("\n");
  const lines: string[] = [];

  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      if (lines.length < maxLines) lines.push("");
      continue;
    }
    let current = words[0];
    for (let i = 1; i < words.length; i++) {
      const test = `${current} ${words[i]}`;
      if (ctx.measureText(test).width <= maxWidth) {
        current = test;
      } else {
        lines.push(current);
        current = words[i];
        if (lines.length >= maxLines) break;
      }
    }
    if (lines.length < maxLines) {
      lines.push(current);
    }
    if (lines.length >= maxLines) break;
  }

  if (lines.length === maxLines) {
    const last = lines[maxLines - 1];
    if (last.length > 3) {
      lines[maxLines - 1] = last.replace(/\s*\S*$/, "...");
    }
  }
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export async function generateInquiryLetterPng(
  data: InquiryLetterData
): Promise<{ dataUrl: string; blob: Blob }> {
  const W = 1000;
  const H = 1240;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas context unavailable");
  }

  const isAdminReply = data.mode === "admin_to_client";
  const dateStr = new Date(data.createdAt || Date.now()).toLocaleDateString(
    "en-IN",
    { day: "2-digit", month: "long", year: "numeric" }
  );

  // Paper background
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, W, H);

  // Subtle outer luxury frame
  ctx.strokeStyle = "#E2E8F0";
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 28, 28, W - 56, H - 56, 24);
  ctx.stroke();

  // Top Header Banner
  const headerGrad = ctx.createLinearGradient(28, 28, W - 28, 190);
  headerGrad.addColorStop(0, "#0E1016");
  headerGrad.addColorStop(0.65, "#1739C6");
  headerGrad.addColorStop(1, "#2456F5");
  ctx.fillStyle = headerGrad;
  drawRoundedRect(ctx, 28, 28, W - 56, 168, 24);
  ctx.fill();
  // Square off bottom corners of header banner
  ctx.fillRect(28, 168, W - 56, 28);

  // Geometric N Emblem
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  drawRoundedRect(ctx, 64, 62, 74, 74, 18);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.35)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(85, 118);
  ctx.lineTo(85, 80);
  ctx.lineTo(117, 118);
  ctx.lineTo(117, 80);
  ctx.stroke();

  // Brand Name & Tagline
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 34px Georgia, serif";
  ctx.fillText("NEXVORA WEB", 158, 102);

  ctx.fillStyle = "#BFDBFE";
  ctx.font = "italic 20px Georgia, serif";
  ctx.fillText("Turning Ideas Into Reality", 158, 134);

  // Right Header Document Label
  ctx.textAlign = "right";
  ctx.fillStyle = "#DBEAFE";
  ctx.font = "bold 13px monospace";
  ctx.fillText(
    isAdminReply ? "OFFICIAL STUDIO RESPONSE" : "OFFICIAL PROJECT INQUIRY LETTER",
    W - 64,
    88
  );
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "600 17px system-ui, -apple-system, sans-serif";
  ctx.fillText(`Date: ${dateStr}`, W - 64, 118);
  ctx.fillStyle = "#BFDBFE";
  ctx.font = "14px monospace";
  ctx.fillText("nexvora-web.vercel.app", W - 64, 144);
  ctx.textAlign = "left";

  // Letter Routing Block (To / From / Subject)
  let y = 236;
  ctx.fillStyle = "#F8FAFC";
  drawRoundedRect(ctx, 64, y, W - 128, 152, 16);
  ctx.fill();
  ctx.strokeStyle = "#E2E8F0";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const toLine = isAdminReply
    ? `${data.name} <${data.email}>`
    : `NEXVORA Web Studio <${data.toEmail}>`;
  const fromLine = isAdminReply
    ? `NEXVORA Web Studio <${data.toEmail}>`
    : `${data.name || "Client"} <${data.email || "Not provided"}>`;
  const subjectLine = isAdminReply
    ? `Re: Your ${data.websiteType} Project Inquiry — NEXVORA Web`
    : `Website Project Inquiry — ${data.websiteType}`;

  const metaRows = [
    { label: "TO:", value: toLine },
    { label: "FROM:", value: fromLine },
    { label: "SUBJECT:", value: subjectLine },
  ];

  let my = y + 40;
  for (const row of metaRows) {
    ctx.fillStyle = "#64748B";
    ctx.font = "bold 14px monospace";
    ctx.fillText(row.label, 90, my);
    ctx.fillStyle = "#0F172A";
    ctx.font = "600 18px system-ui, -apple-system, sans-serif";
    ctx.fillText(row.value.slice(0, 68), 192, my);
    my += 42;
  }

  // Project Specs Pills (Brand / Website Type / Budget)
  y = 418;
  const colW = (W - 128 - 24) / 2;

  // Box 1: Website Type & Brand
  ctx.fillStyle = "#EFF6FF";
  drawRoundedRect(ctx, 64, y, colW, 110, 16);
  ctx.fill();
  ctx.strokeStyle = "#BFDBFE";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = "#1D4ED8";
  ctx.font = "bold 12px monospace";
  ctx.fillText("WEBSITE TYPE & BRAND", 86, y + 32);
  ctx.fillStyle = "#0F172A";
  ctx.font = "bold 20px system-ui, -apple-system, sans-serif";
  ctx.fillText((data.websiteType || "Custom Website").slice(0, 32), 86, y + 64);
  ctx.fillStyle = "#475569";
  ctx.font = "15px system-ui, -apple-system, sans-serif";
  ctx.fillText(
    `Brand: ${(data.businessName || "Not specified").slice(0, 34)}`,
    86,
    y + 92
  );

  // Box 2: Selected Budget
  ctx.fillStyle = "#F0FDF4";
  drawRoundedRect(ctx, 64 + colW + 24, y, colW, 110, 16);
  ctx.fill();
  ctx.strokeStyle = "#BBF7D0";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = "#15803D";
  ctx.font = "bold 12px monospace";
  ctx.fillText("SELECTED BUDGET PACKAGE", 86 + colW + 24, y + 32);
  ctx.fillStyle = "#0F172A";
  ctx.font = "bold 18px system-ui, -apple-system, sans-serif";
  const budgetLines = wrapLines(
    ctx,
    data.budgetRange || "Custom / Let's Discuss",
    colW - 44,
    2
  );
  budgetLines.forEach((line, idx) => {
    ctx.fillText(line, 86 + colW + 24, y + 64 + idx * 24);
  });

  // Formal Letter Salutation & Body
  y = 568;
  ctx.fillStyle = "#0F172A";
  ctx.font = "bold 21px Georgia, serif";
  ctx.fillText(
    isAdminReply ? `Dear ${data.name || "Valued Client"},` : "Dear NEXVORA Web Team,",
    64,
    y
  );

  y += 38;
  ctx.fillStyle = "#334155";
  ctx.font = "18px system-ui, -apple-system, sans-serif";
  const introText = isAdminReply
    ? "Thank you for reaching out to NEXVORA Web. We have reviewed your project inquiry and budget details. Here is our response regarding your website:"
    : "I am writing to formally request a custom website from NEXVORA Web. Below are my project requirements and details for your review:";
  const introLines = wrapLines(ctx, introText, W - 128, 3);
  for (const line of introLines) {
    ctx.fillText(line, 64, y);
    y += 28;
  }

  // Requirements / Message Box
  y += 14;
  const boxH = 260;
  ctx.fillStyle = "#F8FAFC";
  drawRoundedRect(ctx, 64, y, W - 128, boxH, 16);
  ctx.fill();
  ctx.strokeStyle = "#CBD5E1";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Left blue accent bar
  ctx.fillStyle = "#2456F5";
  drawRoundedRect(ctx, 64, y, 8, boxH, 4);
  ctx.fill();

  ctx.fillStyle = "#2456F5";
  ctx.font = "bold 12px monospace";
  ctx.fillText(
    isAdminReply ? "NEXVORA STUDIO MESSAGE & PROJECT BRIEF" : "PROJECT REQUIREMENTS",
    94,
    y + 34
  );

  ctx.fillStyle = "#0F172A";
  ctx.font = "18px system-ui, -apple-system, sans-serif";
  const bodyContent = isAdminReply
    ? data.adminReply
      ? `${data.adminReply}\n\nClient Brief: ${data.requirements}`
      : `Client Brief: ${data.requirements || "Custom website inquiry."}`
    : data.requirements || "Please share more information about packages, timeline, and next steps.";
  const reqLines = wrapLines(ctx, bodyContent, W - 188, 7);
  reqLines.forEach((line, i) => {
    ctx.fillText(line, 94, y + 68 + i * 28);
  });

  // Closing & Signature
  y += boxH + 40;
  ctx.fillStyle = "#334155";
  ctx.font = "18px system-ui, -apple-system, sans-serif";
  const closingLines = wrapLines(
    ctx,
    isAdminReply
      ? "Please reply directly to this email so we can finalize your design direction, timeline, and budget."
      : "I would love to receive more information and discuss the next steps and budget with your team.",
    W - 128,
    2
  );
  for (const line of closingLines) {
    ctx.fillText(line, 64, y);
    y += 28;
  }

  y += 22;
  ctx.fillStyle = "#64748B";
  ctx.font = "italic 18px Georgia, serif";
  ctx.fillText("Warm regards,", 64, y);

  y += 32;
  ctx.fillStyle = "#0F172A";
  ctx.font = "bold 24px Georgia, serif";
  ctx.fillText(
    isAdminReply ? "NEXVORA Web Studio" : data.name || "Prospective Client",
    64,
    y
  );

  ctx.fillStyle = "#2456F5";
  ctx.font = "15px monospace";
  ctx.fillText(
    isAdminReply ? data.toEmail : data.email || "",
    64,
    y + 26
  );

  // Footer Bar
  ctx.strokeStyle = "#E2E8F0";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(64, H - 88);
  ctx.lineTo(W - 64, H - 88);
  ctx.stroke();

  ctx.fillStyle = "#64748B";
  ctx.font = "13px monospace";
  ctx.fillText("NEXVORA.WEB — Customer Care Center", 64, H - 56);
  ctx.textAlign = "right";
  ctx.fillText(`Official Email: ${data.toEmail}`, W - 64, H - 56);
  ctx.textAlign = "left";

  const dataUrl = canvas.toDataURL("image/png");
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => {
      if (b) resolve(b);
      else reject(new Error("Could not encode PNG"));
    }, "image/png");
  });

  return { dataUrl, blob };
}

export async function copyImageBlobToClipboard(blob: Blob): Promise<boolean> {
  try {
    if (
      typeof navigator !== "undefined" &&
      navigator.clipboard &&
      typeof window !== "undefined" &&
      "ClipboardItem" in window
    ) {
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": blob }),
      ]);
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export function buildFormalLetterText(data: InquiryLetterData): string {
  const isAdminReply = data.mode === "admin_to_client";
  if (isAdminReply) {
    return [
      `Dear ${data.name || "Valued Client"},`,
      ``,
      `Thank you for contacting NEXVORA Web regarding your ${data.websiteType} project.`,
      ``,
      `--- PROJECT SUMMARY ---`,
      `Brand / Business: ${data.businessName || "Not specified"}`,
      `Website Type: ${data.websiteType}`,
      `Budget Package: ${data.budgetRange}`,
      data.adminReply ? `Our Response: ${data.adminReply}` : "",
      `-----------------------`,
      ``,
      `(Tip: Press Ctrl+V to paste the copied NEXVORA Official Letter Image right here!)`,
      ``,
      `Warm regards,`,
      `NEXVORA Web Studio`,
      `${data.toEmail}`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  return [
    `Dear NEXVORA Web Team,`,
    ``,
    `I am writing to formally request a custom website from NEXVORA Web and would like more information to finalize my project and budget.`,
    ``,
    `--- PROJECT INQUIRY LETTER ---`,
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Business / Brand: ${data.businessName || "Not specified"}`,
    `Website Type: ${data.websiteType}`,
    `Selected Budget: ${data.budgetRange}`,
    `Requirements: ${data.requirements || "Please share more details and next steps."}`,
    `------------------------------`,
    ``,
    `(Press Ctrl+V / Paste here to attach the copied NEXVORA Inquiry Letter Image!)`,
    ``,
    `Warm regards,`,
    `${data.name}`,
  ].join("\n");
}

export function buildGmailComposeUrl(params: {
  to: string;
  subject: string;
  body: string;
}): string {
  const q = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: params.to,
    su: params.subject,
    body: params.body,
  });
  return `https://mail.google.com/mail/?${q.toString()}`;
}

export function buildMailtoUrl(params: {
  to: string;
  subject: string;
  body: string;
}): string {
  return `mailto:${encodeURIComponent(params.to)}?subject=${encodeURIComponent(
    params.subject
  )}&body=${encodeURIComponent(params.body)}`;
}
