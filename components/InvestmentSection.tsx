"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Bath, BedDouble, Download, Layers, Maximize2 } from "lucide-react";
import { INVESTMENT_METRICS, INVESTMENT_OFFERS } from "@/data/investments";
import { BlurFade } from "./motion/BlurFade";
import { SplitHeading } from "./motion/SplitHeading";

interface InvestmentSectionProps {
  onBookOffer: (offerTitle: string) => void;
}

export function InvestmentSection({ onBookOffer }: InvestmentSectionProps) {
  const [hoveredBar, setHoveredBar] = useState<{
    metricId: string;
    index: number;
  } | null>(null);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const handleBrochure = (id: string, title: string, roi: string, income: string) => {
    const summary = `HORIZON ESTATE — INVESTMENT BRIEF\nProperty: ${title}\nProjected Monthly Income: ${income}\nEstimated Annual ROI: ${roi}\nContact: +1 (415) 555-0198`;
    const blob = new Blob([summary], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${title.toLowerCase().replace(/\s+/g, "-")}-brochure.txt`;
    link.click();
    URL.revokeObjectURL(url);

    setDownloadedId(id);
    window.setTimeout(() => setDownloadedId(null), 2000);
  };

  return (
    <section
      id="investments"
      className="mx-auto w-full max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20"
    >
      {/* Section Header */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end mb-10">
        <div className="md:col-span-6">
          <SplitHeading
            lines={["Reliable facilities", "for stable investments"]}
            className="text-[28px] sm:text-[36px] font-normal leading-[1.12] tracking-[-0.03em] text-[#141414]"
          />
        </div>
        <BlurFade delay={0.12} className="md:col-span-6">
          <p className="max-w-[340px] md:ml-auto text-[12px] leading-[1.6] text-[#78787D]">
            Our assets are not just square meters, it&apos;s an opportunity for your
            capital to work for you. We carefully select the best investment
            offers for our clients.
          </p>
        </BlurFade>
      </div>

      {/* 3 KPI Bar Chart Cards (zero-flicker hover) */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {INVESTMENT_METRICS.map((metric) => {
          const activeBar =
            hoveredBar?.metricId === metric.id
              ? metric.bars[hoveredBar.index]
              : metric.bars[metric.bars.length - 1];
          const isChartHovered = hoveredBar?.metricId === metric.id;

          return (
            <div
              key={metric.id}
              className="rounded-[8px] bg-[#F7F7F7] p-5 border border-[#EBEBEB]"
            >
              <div className="flex h-5 items-center justify-between">
                <span className="text-[11px] font-medium text-[#78787D]">
                  {metric.label}
                </span>
                <span
                  className={`rounded-[3px] bg-[#141414] px-1.5 py-0.5 text-[10px] font-medium text-white transition-opacity duration-150 ${
                    isChartHovered ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {activeBar.month}: {activeBar.display}
                </span>
              </div>

              <p className="mt-1 text-[26px] font-normal tracking-tight tabular-nums text-[#141414]">
                {metric.value}
              </p>

              <div
                onMouseLeave={() => setHoveredBar(null)}
                className="mt-5 flex h-20 items-end"
              >
                {metric.bars.map((bar, idx) => {
                  const isHovered =
                    hoveredBar?.metricId === metric.id && hoveredBar.index === idx;
                  const isPeak = idx === metric.bars.length - 1;
                  return (
                    <div
                      key={bar.month}
                      onMouseEnter={() =>
                        setHoveredBar({ metricId: metric.id, index: idx })
                      }
                      className="flex h-full flex-1 items-end px-[3px] cursor-pointer"
                    >
                      <motion.div
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{
                          duration: 0.45,
                          delay: idx * 0.03,
                          ease: [0.23, 1, 0.32, 1],
                        }}
                        style={{ height: `${bar.value}%`, transformOrigin: "bottom" }}
                        className="h-full w-full"
                      >
                        <div
                          className={`h-full w-full rounded-t-[2px] transition-colors duration-150 ${
                            isHovered || (!isChartHovered && isPeak)
                              ? "bg-[#141414]"
                              : "bg-[#DFDFDF]"
                          }`}
                        />
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Horizontal Offers List */}
      <div className="mt-12">
        <h3 className="mb-5 text-[16px] font-medium text-[#141414]">
          Offers for investment
        </h3>

        <div className="space-y-4">
          {INVESTMENT_OFFERS.map((offer, idx) => (
            <BlurFade key={offer.id} delay={idx * 0.06} yOffset={16}>
              <article className="grid grid-cols-1 gap-5 rounded-[10px] bg-[#F7F7F7] p-4 sm:p-5 border border-[#EBEBEB] lg:grid-cols-12 transition-colors duration-200 hover:border-[#D4D4D8]">
                <div className="aspect-[16/10] lg:aspect-auto lg:h-44 overflow-hidden rounded-[6px] bg-[#EFEFEF] lg:col-span-4">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-col justify-between lg:col-span-5 py-1">
                  <div>
                    <h4 className="text-[16px] font-semibold text-[#141414]">
                      {offer.title}
                    </h4>
                    <p className="text-[11px] text-[#78787D]">{offer.location}</p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#52525B]">
                      <span className="inline-flex items-center gap-1">
                        <Maximize2 className="h-3 w-3 text-[#78787D]" />
                        {offer.areaSqm} m²
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Layers className="h-3 w-3 text-[#78787D]" />
                        {offer.floors} floors
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <BedDouble className="h-3 w-3 text-[#78787D]" />
                        {offer.beds} beds
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Bath className="h-3 w-3 text-[#78787D]" />
                        {offer.baths} {offer.baths === 1 ? "bath" : "baths"}
                      </span>
                    </div>

                    <p className="mt-3 text-[12px] leading-[1.6] text-[#78787D]">
                      {offer.description}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onBookOffer(offer.title)}
                      className="btn-press rounded-[4px] bg-[#141414] px-4 py-2 text-[12px] font-medium text-white hover:bg-[#27272A]"
                    >
                      Book now
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleBrochure(
                          offer.id,
                          offer.title,
                          offer.roi,
                          offer.monthlyIncome
                        )
                      }
                      className="btn-press inline-flex items-center gap-1.5 rounded-[4px] border border-[#DCDCDC] bg-white px-3.5 py-2 text-[12px] font-medium text-[#141414] hover:border-[#141414]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      {downloadedId === offer.id
                        ? "Brief downloaded"
                        : "Download brochure"}
                    </button>
                  </div>
                </div>

                <div className="flex flex-row lg:flex-col justify-between lg:justify-center gap-4 border-t lg:border-t-0 lg:border-l border-black/[0.06] pt-4 lg:pt-0 lg:pl-6 lg:col-span-3">
                  <div>
                    <p className="text-[18px] font-semibold tabular-nums text-[#141414]">
                      {offer.monthlyIncome}
                    </p>
                    <p className="text-[10px] text-[#78787D]">Income</p>
                  </div>
                  <div>
                    <p className="text-[18px] font-semibold tabular-nums text-[#141414]">
                      {offer.roi}
                    </p>
                    <p className="text-[10px] text-[#78787D]">ROI</p>
                  </div>
                  <div>
                    <p className="text-[18px] font-semibold tabular-nums text-[#141414]">
                      {offer.annualReturn}
                    </p>
                    <p className="text-[10px] text-[#78787D]">Return</p>
                  </div>
                </div>
              </article>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
