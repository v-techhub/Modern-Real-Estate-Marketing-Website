"use client";

import { HeroVideoStage } from "./HeroVideoStage";
import { BlurFade } from "./motion/BlurFade";
import { SplitHeading } from "./motion/SplitHeading";

interface HeroSectionProps {
  onStartNow: () => void;
}

export function HeroSection({ onStartNow }: HeroSectionProps) {
  return (
    <section className="hero-desktop-height relative flex flex-col w-full overflow-hidden bg-white md:block">
      {/* Mobile: Video First (order-1) | Desktop: Full-Viewport Background */}
      <div className="order-1 md:contents">
        <HeroVideoStage />
      </div>

      {/* Mobile: Clean Text Below Video (order-2) | Desktop: Floating in Upper Sky */}
      <div className="order-2 relative z-10 mx-auto w-full max-w-[1280px] px-6 pt-3 pb-10 md:pt-12 md:pb-0 lg:px-10 lg:pt-14">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-start">
          <div className="md:col-span-7">
            <SplitHeading
              as="h1"
              immediate
              delay={0.18}
              lines={["Find a place you", "will call home"]}
              className="text-[36px] sm:text-[48px] lg:text-[62px] font-normal leading-[1.04] tracking-[-0.035em] text-[#141414]"
            />

            <BlurFade
              immediate
              delay={0.28}
              yOffset={10}
              className="mt-3 md:hidden"
            >
              <p className="text-[13px] leading-[1.6] text-[#78787D]">
                With us you will find not just accommodation, but a place where
                your new life begins, full of cosiness and possibilities.
              </p>
            </BlurFade>

            <BlurFade immediate delay={0.34} yOffset={10} className="mt-5">
              <button
                type="button"
                onClick={onStartNow}
                className="btn-press inline-flex max-md:w-full items-center justify-center rounded-[4px] bg-[#141414] px-5 py-2.5 text-[13px] md:text-[12px] font-medium text-white hover:bg-[#27272A]"
              >
                Book a call
              </button>
            </BlurFade>
          </div>

          <BlurFade
            immediate
            delay={0.24}
            yOffset={10}
            className="hidden md:block md:col-span-5 md:pt-2"
          >
            <p className="max-w-[320px] md:ml-auto text-[12px] leading-[1.6] text-[#78787D]">
              With us you will find not just accommodation, but a place where your
              new life begins, full of cosiness and possibilities.
            </p>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
