"use client";

import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { BlurFade } from "./motion/BlurFade";
import { SplitHeading } from "./motion/SplitHeading";

interface CtaBannerProps {
  onGetConsultation: () => void;
}

export function CtaBanner({ onGetConsultation }: CtaBannerProps) {
  return (
    <section
      id="editorial"
      className="mx-auto w-full max-w-[1280px] px-6 py-14 lg:px-10 lg:py-20"
    >
      <BlurFade className="relative overflow-hidden rounded-[12px] bg-[#F6F6F5] border border-[#E8E8E6] p-7 sm:p-12 lg:p-14">
        {/* Magic UI-inspired Subtle Architectural Grid Pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.45]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(20,20,20,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,20,20,0.04) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
            maskImage:
              "radial-gradient(ellipse 75% 80% at 30% 50%, black 35%, transparent 100%)",
          }}
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#52525B]">
              <ShieldCheck className="h-3 w-3 text-[#141414]" />
              Private Advisory
            </span>

            <SplitHeading
              lines={["Smart selection", "of premium real estate"]}
              className="mt-4 text-[30px] sm:text-[38px] font-normal leading-[1.1] tracking-[-0.03em] text-[#141414]"
            />

            <p className="mt-3.5 max-w-[410px] text-[13px] leading-[1.65] text-[#78787D]">
              We offer a selection of premium real estate — from modern villas to
              historical residences — each chosen for its architectural
              integrity, location, and long-term value.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#properties"
                className="btn-press group relative inline-flex items-center gap-1.5 overflow-hidden rounded-[4px] bg-[#141414] px-5 py-2.5 text-[12px] font-medium text-white hover:bg-[#27272A]"
              >
                <span>Explore properties</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <button
                type="button"
                onClick={onGetConsultation}
                className="btn-press rounded-[4px] border border-[#DCDCDC] bg-white px-5 py-2.5 text-[12px] font-medium text-[#141414] hover:border-[#141414]"
              >
                Get consultation
              </button>
            </div>
          </div>

          {/* Layered Editorial Photography */}
          <div className="relative flex items-center justify-end lg:col-span-6">
            <div className="relative w-full max-w-[440px]">
              <div className="hidden sm:block absolute -left-8 bottom-4 z-10 w-44 aspect-[4/3] overflow-hidden rounded-[8px] border-4 border-white shadow-xl">
                <img
                  src="/images/properties/azura-villa.jpg"
                  alt="Mykonos cliffside villa"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="ml-auto w-full sm:w-[82%] aspect-[4/3] overflow-hidden rounded-[10px] border-4 border-white shadow-2xl">
                <img
                  src="/images/cta-couple.jpg"
                  alt="Couple holding keys to their new architectural home"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </BlurFade>
    </section>
  );
}
