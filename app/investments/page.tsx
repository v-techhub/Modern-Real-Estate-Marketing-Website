"use client";

import { CtaBanner } from "@/components/CtaBanner";
import { InvestmentSection } from "@/components/InvestmentSection";
import { SiteShell } from "@/components/SiteShell";
import { BlurFade } from "@/components/motion/BlurFade";
import { SplitHeading } from "@/components/motion/SplitHeading";

const PILLARS = [
  {
    title: "Institutional Due Diligence",
    detail:
      "Every asset undergoes structural, cadastral, and rental-yield stress testing before entering our portfolio.",
  },
  {
    title: "Cross-Border Structuring",
    detail:
      "Dedicated legal and tax counsel across Delaware, EU, and Caribbean jurisdictions for frictionless ownership.",
  },
  {
    title: "Turnkey Yield Management",
    detail:
      "Full hospitality operations, seasonal pricing optimization, and preventative architectural maintenance.",
  },
];

export default function InvestmentsPage() {
  return (
    <SiteShell>
      {(openConsultation) => (
        <>
          <section className="mx-auto w-full max-w-[1280px] px-6 pt-12 pb-2 lg:px-10 lg:pt-16">
            <span className="inline-block rounded-full border border-black/10 bg-[#F7F7F7] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#52525B]">
              Capital &amp; Yield
            </span>
            <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7">
                <SplitHeading
                  as="h1"
                  immediate
                  lines={["Tangible real estate", "engineered for yield"]}
                  className="text-[36px] sm:text-[50px] font-normal leading-[1.06] tracking-[-0.035em] text-[#141414]"
                />
              </div>
              <BlurFade immediate delay={0.14} className="md:col-span-5">
                <p className="text-[13px] leading-[1.6] text-[#78787D]">
                  Target 10%–15% annual net yields backed by prime coastal and alpine real assets.
                </p>
              </BlurFade>
            </div>
          </section>

          <InvestmentSection onBookOffer={(title) => openConsultation(title)} />

          <section className="mx-auto w-full max-w-[1280px] px-6 pb-16 lg:px-10">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {PILLARS.map((pillar, idx) => (
                <BlurFade key={pillar.title} delay={idx * 0.06}>
                  <div className="rounded-[8px] bg-[#F7F7F7] p-6 border border-[#EBEBEB] h-full">
                    <h3 className="text-[15px] font-semibold text-[#141414]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[12px] leading-[1.65] text-[#78787D]">
                      {pillar.detail}
                    </p>
                  </div>
                </BlurFade>
              ))}
            </div>
          </section>

          <CtaBanner onGetConsultation={() => openConsultation("Investment Portfolio")} />
        </>
      )}
    </SiteShell>
  );
}
