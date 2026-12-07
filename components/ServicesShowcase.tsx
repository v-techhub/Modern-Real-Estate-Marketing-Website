"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SERVICE_STEPS } from "@/data/services";
import { BlurFade } from "./motion/BlurFade";
import { SplitHeading } from "./motion/SplitHeading";
import { DistortionWave } from "./ui/distortion-wave";

interface ServicesShowcaseProps {
  onGetConsultation: () => void;
}

export function ServicesShowcase({ onGetConsultation }: ServicesShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(1);
  const [inspectBlueprint, setInspectBlueprint] = useState(false);
  const blueprintTriggerRef = useRef<HTMLButtonElement>(null);
  const current = SERVICE_STEPS[activeIndex];

  return (
    <section
      id="services"
      className="mx-auto w-full max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20"
    >
      {/* Section Header */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end mb-10">
        <div className="md:col-span-6">
          <SplitHeading
            lines={["See what we offer", "and how it works"]}
            className="text-[28px] sm:text-[36px] font-normal leading-[1.12] tracking-[-0.03em] text-[#141414]"
          />
        </div>
        <BlurFade delay={0.12} className="md:col-span-6">
          <p className="max-w-[340px] md:ml-auto text-[12px] leading-[1.6] text-[#78787D]">
            Virtual tours, curated listings, and expert guidance — everything you
            need to explore and buy with confidence.
          </p>
        </BlurFade>
      </div>

      {/* Split Card */}
      <BlurFade className="grid grid-cols-1 overflow-hidden rounded-[10px] bg-[#F7F7F7] border border-[#EBEBEB] lg:grid-cols-12">
        {/* Left Interactive Steps */}
        <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, transform: "translateY(8px)" }}
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              exit={{ opacity: 0, transform: "translateY(-6px)" }}
              transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
            >
              <h3 className="text-[22px] font-normal tracking-[-0.02em] text-[#141414]">
                {current.title}
              </h3>
              <p className="mt-3 max-w-[300px] text-[13px] leading-[1.6] text-[#78787D]">
                {current.description}
              </p>
              <button
                type="button"
                onClick={onGetConsultation}
                className="btn-press mt-6 rounded-[4px] border border-[#DCDCDC] bg-white px-4 py-2 text-[12px] font-medium text-[#141414] hover:border-[#141414]"
              >
                Get consultation
              </button>
            </motion.div>
          </AnimatePresence>

          <div className="mt-12 space-y-2 border-t border-black/[0.06] pt-6">
            {SERVICE_STEPS.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`relative flex w-full items-center gap-2.5 text-left text-[12px] transition-colors ${
                    isActive
                      ? "font-semibold text-[#141414]"
                      : "text-[#A1A1AA] hover:text-[#52525B]"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="service-step-dot"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="h-1.5 w-1.5 rounded-full bg-[#141414]"
                    />
                  ) : (
                    <span className="h-1.5 w-1.5 rounded-full bg-transparent" />
                  )}
                  <span>{step.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Architectural Image + Distortion Wave Floorplan Toggle */}
        <div className="relative min-h-[340px] lg:col-span-7 bg-[#EFEFEF] overflow-hidden">
          <DistortionWave
            revealed={inspectBlueprint}
            type="horizontal"
            source={blueprintTriggerRef}
            className="h-full w-full min-h-[340px] bg-[#EFEFEF]"
            overlay={
              <button
                ref={blueprintTriggerRef}
                type="button"
                onClick={() => setInspectBlueprint((prev) => !prev)}
                className="btn-press absolute bottom-5 right-5 w-44 sm:w-52 rounded-[8px] bg-white p-2.5 text-left shadow-xl border border-black/10 hover:border-[#141414]"
              >
                <img
                  src="/images/floorplan.jpg"
                  alt={current.floorplanCaption}
                  className="aspect-[4/3] w-full rounded-[4px] object-cover"
                />
                <p className="mt-1.5 flex items-center justify-between text-[10px] font-medium text-[#141414]">
                  <span className="truncate">{current.floorplanCaption}</span>
                  <span className="ml-2 shrink-0 text-[#78787D]">
                    {inspectBlueprint ? "Photo" : "Expand"}
                  </span>
                </p>
              </button>
            }
            revealedContent={
              <div className="flex h-full min-h-[340px] w-full flex-col items-center justify-center bg-white p-8">
                <img
                  src="/images/floorplan.jpg"
                  alt={current.floorplanCaption}
                  className="max-h-[260px] w-auto object-contain"
                />
                <p className="mt-3 text-[12px] font-medium text-[#141414]">
                  {current.floorplanCaption}
                </p>
              </div>
            }
          >
            <div className="h-full min-h-[340px] w-full bg-[#EFEFEF]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.image}
                  src={current.image}
                  alt={current.title}
                  initial={{ opacity: 0.4, transform: "scale(1.03)" }}
                  animate={{ opacity: 1, transform: "scale(1)" }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                  className="h-full min-h-[340px] w-full object-cover"
                />
              </AnimatePresence>
            </div>
          </DistortionWave>
        </div>
      </BlurFade>
    </section>
  );
}
