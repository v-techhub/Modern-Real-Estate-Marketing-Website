"use client";

import { useState } from "react";
import { CtaBanner } from "@/components/CtaBanner";
import { PropertyExplorer } from "@/components/PropertyExplorer";
import { PropertyModal } from "@/components/PropertyModal";
import { SiteShell } from "@/components/SiteShell";
import { BlurFade } from "@/components/motion/BlurFade";
import { SplitHeading } from "@/components/motion/SplitHeading";
import type { PropertyListing } from "@/data/types";

export default function PropertiesPage() {
  const [selectedProperty, setSelectedProperty] = useState<PropertyListing | null>(null);

  return (
    <SiteShell>
      {(openConsultation) => (
        <>
          <section className="mx-auto w-full max-w-[1280px] px-6 pt-12 pb-2 lg:px-10 lg:pt-16">
            <span className="inline-block rounded-full border border-black/10 bg-[#F7F7F7] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#52525B]">
              Curated Assets
            </span>
            <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7">
                <SplitHeading
                  as="h1"
                  immediate
                  lines={["Architectural residences", "across global coastlines"]}
                  className="text-[36px] sm:text-[50px] font-normal leading-[1.06] tracking-[-0.035em] text-[#141414]"
                />
              </div>
              <BlurFade immediate delay={0.14} className="md:col-span-5">
                <p className="text-[13px] leading-[1.6] text-[#78787D]">
                  Explore verified residences, coastal villas, and alpine retreats. Select any asset
                  to inspect its full architectural dossier.
                </p>
              </BlurFade>
            </div>
          </section>

          <PropertyExplorer onSelectProperty={setSelectedProperty} />

          <CtaBanner onGetConsultation={() => openConsultation("Property Acquisition")} />

          <PropertyModal
            property={selectedProperty}
            onClose={() => setSelectedProperty(null)}
            onBookViewing={(title) => openConsultation(title)}
          />
        </>
      )}
    </SiteShell>
  );
}
