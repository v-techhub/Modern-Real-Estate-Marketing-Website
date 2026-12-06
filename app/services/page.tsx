"use client";

import { CtaBanner } from "@/components/CtaBanner";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { SiteShell } from "@/components/SiteShell";
import { BlurFade } from "@/components/motion/BlurFade";
import { SplitHeading } from "@/components/motion/SplitHeading";

const CAPABILITIES = [
  {
    step: "01",
    title: "Off-Market Sourcing",
    description:
      "Access private architectural residences before public listing through our direct developer and family-office network.",
  },
  {
    step: "02",
    title: "3D & Private Viewings",
    description:
      "Immersive virtual walkthroughs paired with coordinated on-site private tours anywhere in the world.",
  },
  {
    step: "03",
    title: "Legal & Escrow Closing",
    description:
      "End-to-end title verification, cross-border compliance, and multi-currency escrow coordination.",
  },
  {
    step: "04",
    title: "Concierge Handover",
    description:
      "Smart-home onboarding, interior curation, and optional turnkey rental management from day one.",
  },
];

export default function ServicesPage() {
  return (
    <SiteShell>
      {(openConsultation) => (
        <>
          <section className="mx-auto w-full max-w-[1280px] px-6 pt-12 pb-2 lg:px-10 lg:pt-16">
            <span className="inline-block rounded-full border border-black/10 bg-[#F7F7F7] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#52525B]">
              Advisory &amp; Concierge
            </span>
            <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7">
                <SplitHeading
                  as="h1"
                  immediate
                  lines={["From first brief", "to key transfer"]}
                  className="text-[36px] sm:text-[50px] font-normal leading-[1.06] tracking-[-0.035em] text-[#141414]"
                />
              </div>
              <BlurFade immediate delay={0.14} className="md:col-span-5">
                <p className="text-[13px] leading-[1.6] text-[#78787D]">
                  Every acquisition is orchestrated by a dedicated advisor, legal counsel, and
                  architectural specialist.
                </p>
              </BlurFade>
            </div>
          </section>

          <ServicesShowcase onGetConsultation={() => openConsultation("Acquisition Services")} />

          <section className="mx-auto w-full max-w-[1280px] px-6 pb-16 lg:px-10">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CAPABILITIES.map((cap, idx) => (
                <BlurFade key={cap.step} delay={idx * 0.05}>
                  <div className="rounded-[8px] bg-[#F7F7F7] p-6 border border-[#EBEBEB] h-full">
                    <span className="font-mono text-[11px] text-[#78787D]">{cap.step}</span>
                    <h3 className="mt-2 text-[15px] font-semibold text-[#141414]">
                      {cap.title}
                    </h3>
                    <p className="mt-2 text-[12px] leading-[1.6] text-[#78787D]">
                      {cap.description}
                    </p>
                  </div>
                </BlurFade>
              ))}
            </div>
          </section>

          <CtaBanner onGetConsultation={() => openConsultation("Private Services")} />
        </>
      )}
    </SiteShell>
  );
}
