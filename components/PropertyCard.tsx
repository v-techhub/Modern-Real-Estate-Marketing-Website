"use client";

import { ArrowUpRight, Bath, BedDouble, Layers, Maximize2 } from "lucide-react";
import type { PropertyListing } from "@/data/types";

interface PropertyCardProps {
  property: PropertyListing;
  onSelect: (property: PropertyListing) => void;
}

export function PropertyCard({ property, onSelect }: PropertyCardProps) {
  return (
    <article
      onClick={() => onSelect(property)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(property);
        }
      }}
      className="group cursor-pointer rounded-[8px] bg-[#F8F8F8] p-2.5 border border-[#ECECEC] transition-[border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5 hover:border-[#D4D4D8] hover:shadow-[0_16px_36px_-18px_rgba(0,0,0,0.14)] focus-visible:outline-2 focus-visible:outline-[#141414]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] bg-[#EFEFEF]">
        <img
          src={property.image}
          alt={property.title}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
        />
        <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-white/92 px-2.5 py-1 text-[10px] font-medium text-[#141414] opacity-0 translate-y-1.5 shadow-sm backdrop-blur-sm transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:opacity-100 group-hover:translate-y-0">
          View residence
          <ArrowUpRight className="h-3 w-3" />
        </span>
      </div>

      <div className="px-1.5 pt-3 pb-1.5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-[14px] font-semibold text-[#141414] truncate">
            {property.title}
          </h3>
          <span className="text-[13px] font-semibold tabular-nums text-[#141414]">
            {property.priceLabel}
          </span>
        </div>

        <p className="mt-0.5 text-[11px] text-[#78787D] truncate">
          {property.location}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-black/[0.05] pt-2.5 text-[11px] text-[#52525B]">
          <span className="inline-flex items-center gap-1">
            <Maximize2 className="h-3 w-3 text-[#78787D]" />
            {property.areaSqm} m²
          </span>
          <span className="inline-flex items-center gap-1">
            <Layers className="h-3 w-3 text-[#78787D]" />
            {property.floors} {property.floors === 1 ? "floor" : "floors"}
          </span>
          <span className="inline-flex items-center gap-1">
            <BedDouble className="h-3 w-3 text-[#78787D]" />
            {property.beds} beds
          </span>
          <span className="inline-flex items-center gap-1">
            <Bath className="h-3 w-3 text-[#78787D]" />
            {property.baths} {property.baths === 1 ? "bath" : "baths"}
          </span>
        </div>
      </div>
    </article>
  );
}
