"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowUpRight,
  Bath,
  BedDouble,
  Check,
  Compass,
  Layers,
  MapPin,
  Maximize2,
  Star,
} from "lucide-react";
import { EXPERT_AGENTS } from "@/data/agents";
import { PROPERTIES } from "@/data/properties";
import type { PropertyListing } from "@/data/types";
import { AssetOwnershipCalculator } from "./AssetOwnershipCalculator";
import { PropertyCard } from "./PropertyCard";
import { SiteShell } from "./SiteShell";
import { BlurFade } from "./motion/BlurFade";
import { SplitHeading } from "./motion/SplitHeading";

export function AssetDetailClient({ property }: { property: PropertyListing }) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [phoneRevealed, setPhoneRevealed] = useState(false);

  const advisor =
    EXPERT_AGENTS.find((a) => a.id === property.advisorId) ?? EXPERT_AGENTS[0];
  const related = PROPERTIES.filter((p) => p.id !== property.id).slice(0, 3);
  const activePhoto = property.gallery[activePhotoIdx] ?? property.image;

  return (
    <SiteShell>
      {(openConsultation) => (
        <article className="mx-auto w-full max-w-[1280px] px-6 py-10 lg:px-10 lg:py-14">
          {/* Breadcrumb */}
          <Link
            href="/properties"
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#78787D] hover:text-[#141414]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to all residences
          </Link>

          {/* Act 1: Editorial Header & Offering Price */}
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <span className="inline-block rounded-full border border-black/10 bg-[#F7F7F7] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#52525B]">
                {property.propertyType} · Verified Architectural Dossier
              </span>
              <SplitHeading
                as="h1"
                immediate
                lines={[property.title]}
                className="mt-3 text-[38px] sm:text-[54px] font-normal leading-[1.04] tracking-[-0.035em] text-[#141414]"
              />
              <p className="mt-2 text-[15px] text-[#52525B]">{property.tagline}</p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-[12px] text-[#78787D]">
                <MapPin className="h-3.5 w-3.5" />
                {property.location}
              </p>
            </div>

            <div className="md:col-span-4 md:text-right space-y-2">
              <p className="text-[11px] uppercase tracking-wider text-[#78787D]">
                Offering price
              </p>
              <p className="text-[34px] font-normal tracking-tight tabular-nums text-[#141414]">
                {property.priceLabel}
              </p>
              <button
                type="button"
                onClick={() => openConsultation(property.title)}
                className="btn-press inline-flex items-center gap-1.5 rounded-[4px] bg-[#141414] px-5 py-2.5 text-[12px] font-medium text-white hover:bg-[#27272A]"
              >
                Schedule private viewing
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive Multi-View Architectural Gallery */}
          <BlurFade immediate delay={0.12} className="mt-8 space-y-3">
            <div className="relative aspect-[16/9] max-h-[580px] w-full overflow-hidden rounded-[10px] border border-[#EBEBEB] bg-[#F3F3F3]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePhoto}
                  src={activePhoto}
                  alt={property.title}
                  initial={{ opacity: 0.45, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.45 }}
                  transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {property.gallery.map((imgSrc, idx) => {
                const isSelected = idx === activePhotoIdx;
                return (
                  <button
                    key={imgSrc + idx}
                    type="button"
                    onClick={() => setActivePhotoIdx(idx)}
                    className={`relative aspect-[16/7] overflow-hidden rounded-[6px] border transition-all ${
                      isSelected
                        ? "border-[#141414] ring-1 ring-[#141414]"
                        : "border-[#EBEBEB] opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt={`${property.title} view ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </BlurFade>

          {/* Architectural Specs Strip */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-[8px] bg-[#F7F7F7] p-5 border border-[#EBEBEB] text-[13px] text-[#141414]">
            <div className="flex items-center gap-2.5">
              <Maximize2 className="h-4 w-4 text-[#78787D]" />
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#78787D]">Area</p>
                <p className="font-medium">{property.areaSqm} m²</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Layers className="h-4 w-4 text-[#78787D]" />
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#78787D]">Levels</p>
                <p className="font-medium">
                  {property.floors} {property.floors === 1 ? "floor" : "floors"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <BedDouble className="h-4 w-4 text-[#78787D]" />
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#78787D]">Suites</p>
                <p className="font-medium">{property.beds} bedrooms</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Bath className="h-4 w-4 text-[#78787D]" />
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#78787D]">Baths</p>
                <p className="font-medium">
                  {property.baths} {property.baths === 1 ? "bath" : "baths"}
                </p>
              </div>
            </div>
          </div>

          {/* Act 2 & 3: Architectural Narrative + Materiality + Floorplan + Estimator */}
          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Storytelling Column */}
            <div className="lg:col-span-7 space-y-10">
              <BlurFade>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#78787D]">
                  01 / Architectural Story
                </span>
                <h2 className="mt-2 text-[26px] font-normal tracking-[-0.025em] text-[#141414]">
                  Light, proportion, and quiet permanence
                </h2>
                <div className="mt-4 space-y-4 text-[14px] leading-[1.75] text-[#52525B]">
                  {property.narrative.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </BlurFade>

              {/* Material Palette */}
              <BlurFade>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#78787D]">
                  02 / Material Palette
                </span>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {property.materials.map((mat) => (
                    <div
                      key={mat.name}
                      className="rounded-[8px] bg-[#F7F7F7] p-4 border border-[#EBEBEB]"
                    >
                      <p className="text-[13px] font-semibold text-[#141414]">
                        {mat.name}
                      </p>
                      <p className="mt-1 text-[11px] text-[#78787D]">{mat.origin}</p>
                    </div>
                  ))}
                </div>
              </BlurFade>

              {/* Proximity & Neighborhood */}
              <BlurFade>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#78787D]">
                  03 / Location &amp; Access
                </span>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {property.neighborhood.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-[8px] bg-white p-4 border border-[#EBEBEB]"
                    >
                      <Compass className="h-4 w-4 text-[#78787D]" />
                      <p className="mt-2 text-[11px] text-[#78787D]">{item.label}</p>
                      <p className="mt-0.5 text-[13px] font-medium text-[#141414]">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </BlurFade>

              {/* Highlights */}
              <div>
                <h3 className="text-[14px] font-medium text-[#141414]">
                  Residence features
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {property.highlights.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F7F7] border border-[#EBEBEB] px-3.5 py-1.5 text-[12px] text-[#27272A]"
                    >
                      <Check className="h-3.5 w-3.5 text-[#141414]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Sidebar: Floorplan, Estimator & Dedicated Advisor */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-[10px] bg-[#F7F7F7] p-5 border border-[#EBEBEB]">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#141414]">
                  Architectural Floorplan
                </p>
                <img
                  src="/images/floorplan.jpg"
                  alt={`${property.title} floorplan`}
                  className="mt-3 aspect-[4/3] w-full rounded-[6px] object-cover border border-black/5 bg-white"
                />
                <button
                  type="button"
                  onClick={() => openConsultation(property.title)}
                  className="btn-press mt-4 w-full rounded-[4px] bg-[#141414] py-2.5 text-[12px] font-medium text-white hover:bg-[#27272A]"
                >
                  Schedule private viewing
                </button>
              </div>

              <AssetOwnershipCalculator
                price={property.price}
                onRequestFinancing={() =>
                  openConsultation(`Financing Brief — ${property.title}`)
                }
              />

              {/* Assigned Advisor Card */}
              <div className="flex items-center gap-4 rounded-[10px] bg-white p-4 border border-[#EBEBEB]">
                <img
                  src={advisor.image}
                  alt={advisor.name}
                  className="h-16 w-16 rounded-[6px] object-cover object-top"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] uppercase tracking-wider text-[#78787D]">
                    Lead Advisor
                  </p>
                  <p className="text-[14px] font-semibold text-[#141414] truncate">
                    {advisor.name}
                  </p>
                  <div className="mt-0.5 flex items-center gap-1 text-[11px] text-[#78787D]">
                    <Star className="h-3 w-3 fill-[#141414] text-[#141414]" />
                    <span className="font-medium text-[#141414]">
                      {advisor.rating.toFixed(1)}
                    </span>
                    <span>({advisor.reviews} reviews)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPhoneRevealed((p) => !p)}
                    className="mt-2 text-[11px] font-medium text-[#141414] underline underline-offset-2"
                  >
                    {phoneRevealed ? advisor.phoneFull : "Reveal direct line"}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Act 4: Continue Exploring */}
          <div className="mt-20 border-t border-[#EAEAEA] pt-12">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-[22px] font-normal tracking-[-0.02em] text-[#141414]">
                Continue exploring
              </h2>
              <Link
                href="/properties"
                className="text-[12px] font-medium text-[#141414] hover:underline"
              >
                View all residences →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <Link key={item.id} href={`/properties/${item.id}`} className="block">
                  <PropertyCard property={item} onSelect={() => {}} />
                </Link>
              ))}
            </div>
          </div>
        </article>
      )}
    </SiteShell>
  );
}
