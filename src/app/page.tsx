import React from "react";
import { getSiteSettings, listPricingPackages, listProjects } from "@/lib/db";
import { AgencyExperience } from "@/components/AgencyExperience";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const projects = listProjects(false);
  const pricing = listPricingPackages();
  const settings = getSiteSettings();

  return (
    <AgencyExperience
      initialProjects={projects}
      initialPricing={pricing}
      initialSettings={settings}
    />
  );
}
