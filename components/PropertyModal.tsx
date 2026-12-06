"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Bath, BedDouble, Check, Layers, MapPin, Maximize2, X } from "lucide-react";
import type { PropertyListing } from "@/data/types";

interface PropertyModalProps {
  property: PropertyListing | null;
  onClose: () => void;
  onBookViewing: (propertyTitle: string) => void;
}

export function PropertyModal({
  property,
  onClose,
  onBookViewing,
}: PropertyModalProps) {
  useEffect(() => {
    if (!property) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [property, onClose]);

  if (!property) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={property.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, transform: "scale(0.95) translateY(8px)" }}
        animate={{ opacity: 1, transform: "scale(1) translateY(0px)" }}
        transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl border border-black/10"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close property details"
          className="btn-press absolute right-4 top-4 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#111111] shadow-md hover:bg-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="aspect-[16/9] w-full bg-[#F3F3F3]">
          <img
            src={property.image}
            alt={property.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="text-[22px] font-semibold text-[#111111]">
                {property.title}
              </h3>
              <p className="mt-0.5 inline-flex items-center gap-1.5 text-[12px] text-[#71717A]">
                <MapPin className="h-3.5 w-3.5" />
                {property.location}
              </p>
            </div>
            <span className="text-[22px] font-semibold tabular-nums text-[#111111]">
              {property.priceLabel}
            </span>
          </div>

          <p className="mt-4 text-[13px] leading-relaxed text-[#52525B]">
            {property.summary}
          </p>

          <div className="mt-4 grid grid-cols-4 gap-2 rounded-lg bg-[#FAFAFA] p-3 border border-black/[0.05] text-[12px] text-[#111111]">
            <div className="flex items-center gap-1.5">
              <Maximize2 className="h-3.5 w-3.5 text-[#71717A]" />
              <span>{property.areaSqm} m²</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-[#71717A]" />
              <span>{property.floors} floors</span>
            </div>
            <div className="flex items-center gap-1.5">
              <BedDouble className="h-3.5 w-3.5 text-[#71717A]" />
              <span>{property.beds} beds</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Bath className="h-3.5 w-3.5 text-[#71717A]" />
              <span>{property.baths} baths</span>
            </div>
          </div>

          <ul className="mt-4 flex flex-wrap gap-2">
            {property.highlights.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F3F3] px-3 py-1 text-[11px] font-medium text-[#27272A]"
              >
                <Check className="h-3 w-3 text-[#111111]" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] pt-4">
            <Link
              href={`/properties/${property.id}`}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#141414] hover:underline"
            >
              Open full asset page
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="btn-press rounded-[4px] border border-black/15 px-4 py-2 text-[12px] font-medium text-[#141414] hover:bg-black/[0.04]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookViewing(property.title);
                }}
                className="btn-press rounded-[4px] bg-[#141414] px-5 py-2 text-[12px] font-medium text-white hover:bg-[#27272A]"
              >
                Schedule private viewing
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
