"use client";

import { AgentsCarousel } from "@/components/AgentsCarousel";
import { CtaBanner } from "@/components/CtaBanner";
import { SiteShell } from "@/components/SiteShell";
import { BlurFade } from "@/components/motion/BlurFade";
import { SplitHeading } from "@/components/motion/SplitHeading";

const STATS = [
  { label: "Portfolio transacted", value: "$2.4B+" },
  { label: "Global markets", value: "18" },
  { label: "Client retention", value: "98%" },
  { label: "Advisory response", value: "< 24h" },
];

const STUDIOS = [
  { city: "New York", address: "450 Mercer St, SoHo", focus: "North America Advisory" },
  { city: "Marbella", address: "Milla de Oro 18", focus: "Mediterranean & Iberian Estates" },
  { city: "Mykonos", address: "Chora Harbor Terrace", focus: "Cycladic & Aegean Villas" },
  { city: "Delaware", address: "6391 Elgin St, Celina", focus: "Private Wealth & Escrow HQ" },
];

export default function AboutPage() {
  return (
    <SiteShell>
      {(openConsultation) => (
        <>
          <section className="mx-auto w-full max-w-[1280px] px-6 pt-12 pb-16 lg:px-10 lg:pt-16">
            <span className="inline-block rounded-full border border-black/10 bg-[#F7F7F7] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#52525B]">
              Who we are
            </span>
            <div className="mt-5 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7">
                <SplitHeading
                  as="h1"
                  immediate
                  lines={["Architecture, clarity,", "and enduring value"]}
                  className="text-[38px] sm:text-[52px] font-normal leading-[1.05] tracking-[-0.035em] text-[#141414]"
                />
              </div>
              <BlurFade immediate delay={0.15} className="md:col-span-5">
                <p className="text-[13px] leading-[1.65] text-[#78787D]">
                  Horizon Estate is a private architectural brokerage connecting discerning buyers
                  and capital partners with residences selected for structural integrity, natural
                  light, and generational appreciation.
                </p>
              </BlurFade>
            </div>

            <BlurFade immediate delay={0.22} className="mt-10 overflow-hidden rounded-[10px] border border-[#EBEBEB]">
              <img
                src="/images/hero-villa-finished.jpg"
                alt="Horizon Estate flagship architectural residence"
                className="aspect-[16/7] w-full object-cover"
              />
            </BlurFade>

            {/* Track Record Metrics */}
            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
              {STATS.map((stat, idx) => (
                <BlurFade key={stat.label} delay={idx * 0.05}>
                  <div className="rounded-[8px] bg-[#F7F7F7] p-5 border border-[#EBEBEB]">
                    <p className="text-[28px] font-normal tracking-tight tabular-nums text-[#141414]">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[11px] text-[#78787D]">{stat.label}</p>
                  </div>
                </BlurFade>
              ))}
            </div>

            {/* Global Studios */}
            <div className="mt-16">
              <h2 className="text-[24px] font-normal tracking-[-0.025em] text-[#141414]">
                Global studios
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {STUDIOS.map((studio, idx) => (
                  <BlurFade key={studio.city} delay={idx * 0.05}>
                    <div className="rounded-[8px] bg-[#F7F7F7] p-5 border border-[#EBEBEB]">
                      <p className="text-[15px] font-semibold text-[#141414]">{studio.city}</p>
                      <p className="mt-1 text-[12px] text-[#52525B]">{studio.address}</p>
                      <p className="mt-3 text-[11px] text-[#78787D]">{studio.focus}</p>
                    </div>
                  </BlurFade>
                ))}
              </div>
            </div>
          </section>

          <AgentsCarousel />
          <CtaBanner onGetConsultation={() => openConsultation("About & Private Advisory")} />
        </>
      )}
    </SiteShell>
  );
}
