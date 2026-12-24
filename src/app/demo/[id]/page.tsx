import React from "react";
import { notFound } from "next/navigation";
import { getProjectById } from "@/lib/db";
import { DemoPreviewPageClient } from "@/components/DemoPreviewPageClient";

export const dynamic = "force-dynamic";

export default async function DemoPreviewPage(context: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await context.params;
  const project = getProjectById(id);

  if (!project) {
    notFound();
  }

  return <DemoPreviewPageClient project={project} />;
}
