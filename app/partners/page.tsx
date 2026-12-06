"use client";

import { ArrowUpRight } from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { SiteShell } from "@/components/SiteShell";
import { BlurFade } from "@/components/motion/BlurFade";
import { SplitHeading } from "@/components/motion/SplitHeading";

const PARTNERS = [
  {
    name: "Atelier Nord",
    category: "Architectural Studio · Zurich",
    description:
      "Lead modernist design partner specializing in cantilevered concrete, acoustic glazing, and low-carbon timber residences.",
  },
  {
    name: "Vanguard Escrow & Counsel",
    category: "Cross-Border Legal · Delaware & Madrid",
    description:
      "Multi-jurisdictional title verification, SPV structuring, and institutional escrow protection for international buyers.",
  },
  {
    name: "Aegean Hospitality Group",
    category: "Yield & Concierge · Mykonos & Marbella",
    description:
      "Full-service seasonal hospitality operator managing guest concierge, maintenance, and annual yield reporting.",
  },
  {
    name: "Meridian Private Capital",
    category: "Structured Financing · New York",
    description:
      "Tailored portfolio mortgages and bridge facilities for high-value residential and commercial acquisitions.",
  },
];

export default function PartnersPage() {
  return (
    <SiteShell>
      {(openConsultation) => (
        <>
          <section className="mx-auto w-full max-w-[1280px] px-6 pt-12 pb-16 lg:px-10 lg:pt-16">
            <span className="inline-block rounded-full border border-black/10 bg-[#F7F7F7] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#52525B]">
              Partner Network
            </span>
            <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7">
                <SplitHeading
                  as="h1"
                  immediate
                  lines={["Built with leading", "studios and counsel"]}
                  className="text-[36px] sm:text-[50px] font-normal leading-[1.06] tracking-[-0.035em] text-[#141414]"
                />
              </div>
              <BlurFade immediate delay={0.14} className="md:col-span-5">
                <p className="text-[13px] leading-[1.6] text-[#78787D]">
                  Our ecosystem unites architectural practices, private banks, legal counsel, and
                  hospitality operators under one standard of execution.
                </p>
              </BlurFade>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
              {PARTNERS.map((partner, idx) => (
                <BlurFade key={partner.name} delay={idx * 0.06}>
                  <article className="flex flex-col justify-between rounded-[10px] bg-[#F7F7F7] p-7 border border-[#EBEBEB] h-full">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wider text-[#78787D]">
                        {partner.category}
                      </p>
                      <h2 className="mt-2 text-[22px] font-normal tracking-[-0.02em] text-[#141414]">
                        {partner.name}
                      </h2>
                      <p className="mt-3 text-[13px] leading-[1.65] text-[#52525B]">
                        {partner.description}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-black/[0.06]">
                      <button
                        type="button"
                        onClick={() => openConsultation(`Partnership Inquiry — ${partner.name}`)}
                        className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#141414] hover:underline"
                      >
                        Request partner introduction
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                </BlurFade>
              ))}
            </div>
          </section>

          <CtaBanner onGetConsultation={() => openConsultation("Strategic Partnership")} />
        </>
      )}
    </SiteShell>
  );
}
