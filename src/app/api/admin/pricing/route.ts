import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { listPricingPackages, updatePricingPackage } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ pricing: listPricingPackages() });
}

export async function PATCH(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const id = String(body.id || "");
    if (!id) {
      return NextResponse.json({ error: "Package id is required" }, { status: 400 });
    }
    const { id: _ignore, ...rest } = body;
    const updated = updatePricingPackage(id, rest);
    if (!updated) {
      return NextResponse.json({ error: "Package not found" }, { status: 404 });
    }
    return NextResponse.json({ package: updated });
  } catch (err) {
    console.error("Update pricing error:", err);
    return NextResponse.json({ error: "Failed to update pricing" }, { status: 500 });
  }
}
