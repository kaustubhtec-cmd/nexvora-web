import React from "react";
import type { Metadata } from "next";
import { NexvoraLogoStudioClient } from "@/components/NexvoraLogoStudioClient";

export const metadata: Metadata = {
  title: "NEXVORA.Logo — AI Logo Generator Studio",
  description:
    "Create luxury, futuristic AI logos in seconds. Try free with watermark or unlock NEXVORA.Logo Pro for ₹1,000 ($12 USD) for unlimited watermark-free HD PNG & Vector SVG downloads.",
};

export default function NexvoraLogoPage() {
  return <NexvoraLogoStudioClient />;
}
