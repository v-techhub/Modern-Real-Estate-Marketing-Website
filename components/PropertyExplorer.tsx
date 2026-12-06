"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Plus, RotateCcw } from "lucide-react";
import {
  PRICE_RANGES,
  PROPERTIES,
  PROPERTY_COUNTRIES,
  PROPERTY_TYPES,
  SIZE_RANGES,
} from "@/data/properties";
import type { ListingCategory, PropertyListing } from "@/data/types";
import { BlurFade } from "./motion/BlurFade";
import { SplitHeading } from "./motion/SplitHeading";
import { PropertyCard } from "./PropertyCard";

interface PropertyExplorerProps {
  onSelectProperty: (property: PropertyListing) => void;
}

const TABS: { id: ListingCategory | "all"; label: string }[] = [
  { id: "buy", label: "Buy" },
  { id: "rent", label: "Rent" },
  { id: "new-developments", label: "New developments" },
  { id: "commercial", label: "Commercial properties" },
];

export function PropertyExplorer({ onSelectProperty }: PropertyExplorerProps) {
  const [activeTab, setActiveTab] = useState<ListingCategory | "all">("buy");
  const [country, setCountry] = useState("All countries");
  const [propertyType, setPropertyType] = useState("New property");
  const [priceLabel, setPriceLabel] = useState(PRICE_RANGES[0].label);
  const [sizeLabel, setSizeLabel] = useState(SIZE_RANGES[0].label);
  const [showMoreOptions, setShowMoreOptions] = useState(false);
  const [minBeds, setMinBeds] = useState(0);

  const filtered = useMemo(() => {
    const selectedPrice =
      PRICE_RANGES.find((p) => p.label === priceLabel) ?? PRICE_RANGES[0];
    const selectedSize =
      SIZE_RANGES.find((s) => s.label === sizeLabel) ?? SIZE_RANGES[0];

    return PROPERTIES.filter((item) => {
      if (activeTab !== "buy" && activeTab !== "all" && item.category !== activeTab) {
        return false;
      }
      if (country !== "All countries" && item.country !== country) return false;
      if (propertyType !== "New property" && item.propertyType !== propertyType) {
        return false;
      }
      if (item.price < selectedPrice.min || item.price > selectedPrice.max) {
        return false;
      }
      if (item.areaSqm < selectedSize.min) return false;
      if (minBeds > 0 && item.beds < minBeds) return false;
      return true;
    });
  }, [activeTab, country, propertyType, priceLabel, sizeLabel, minBeds]);

  const handleClear = () => {
    setActiveTab("buy");
    setCountry("All countries");
    setPropertyType("New property");
    setPriceLabel(PRICE_RANGES[0].label);
    setSizeLabel(SIZE_RANGES[0].label);
    setMinBeds(0);
  };

  return (
    <section
      id="properties"
      className="mx-auto w-full max-w-[1280px] px-6 py-16 lg:px-10 lg:py-20"
    >
      {/* Section Header */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end mb-8">
        <div className="md:col-span-6">
          <SplitHeading
            lines={["We help you find the", "home that will be yours"]}
            className="text-[28px] sm:text-[36px] font-normal leading-[1.12] tracking-[-0.03em] text-[#141414]"
          />
        </div>
        <BlurFade delay={0.12} className="md:col-span-6">
          <p className="max-w-[330px] md:ml-auto text-[12px] leading-[1.6] text-[#78787D]">
            Our projects are about harmony, style, and care that everyone lives in
            what is really important to them.
          </p>
        </BlurFade>
      </div>

      {/* Filter Bar */}
      <div className="rounded-[8px] bg-[#F7F7F7] p-4 sm:p-5 border border-[#EBEBEB]">
        {/* Category Tabs with Sliding Pill */}
        <div className="flex flex-wrap gap-1.5 border-b border-black/[0.06] pb-3.5">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative btn-press rounded-[4px] px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                  isActive
                    ? "text-[#141414]"
                    : "text-[#78787D] hover:text-[#141414]"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="property-tab-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-[4px] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
                  />
                ) : null}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Selectors */}
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          <select
            aria-label="Country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="h-10 rounded-md border border-black/10 bg-[#FAFAFA] px-3 text-[12px] text-[#111111] outline-none focus:border-[#111111]"
          >
            {PROPERTY_COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            aria-label="Property type"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="h-10 rounded-md border border-black/10 bg-[#FAFAFA] px-3 text-[12px] text-[#111111] outline-none focus:border-[#111111]"
          >
            {PROPERTY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <select
            aria-label="Price range"
            value={priceLabel}
            onChange={(e) => setPriceLabel(e.target.value)}
            className="h-10 rounded-md border border-black/10 bg-[#FAFAFA] px-3 text-[12px] text-[#111111] outline-none focus:border-[#111111]"
          >
            {PRICE_RANGES.map((p) => (
              <option key={p.label} value={p.label}>
                {p.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Size"
            value={sizeLabel}
            onChange={(e) => setSizeLabel(e.target.value)}
            className="h-10 rounded-md border border-black/10 bg-[#FAFAFA] px-3 text-[12px] text-[#111111] outline-none focus:border-[#111111]"
          >
            {SIZE_RANGES.map((s) => (
              <option key={s.label} value={s.label}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        {/* Expandable More Options */}
        {showMoreOptions ? (
          <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-black/[0.06] pt-3 text-[12px]">
            <span className="text-[#71717A]">Minimum bedrooms:</span>
            {[0, 3, 4, 5].map((count) => (
              <button
                key={count}
                type="button"
                onClick={() => setMinBeds(count)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium border ${
                  minBeds === count
                    ? "border-[#111111] bg-[#111111] text-white"
                    : "border-black/10 text-[#52525B] hover:border-black/25"
                }`}
              >
                {count === 0 ? "Any" : `${count}+ beds`}
              </button>
            ))}
          </div>
        ) : null}

        {/* Bottom Filter Controls */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setShowMoreOptions((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#111111] hover:opacity-75"
          >
            <Plus className="h-3.5 w-3.5" />
            {showMoreOptions ? "Fewer options" : "More options"}
          </button>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1.5 text-[12px] text-[#71717A] hover:text-[#111111]"
            >
              <RotateCcw className="h-3 w-3" />
              Clear filters
            </button>
            <a
              href="#new-properties-grid"
              className="btn-press rounded-md bg-[#111111] px-4 py-2 text-[12px] font-medium text-white hover:bg-[#27272A]"
            >
              Show properties ({filtered.length})
            </a>
          </div>
        </div>
      </div>

      {/* New Properties Grid */}
      <div id="new-properties-grid" className="mt-10">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-[16px] font-medium text-[#111111]">New properties</h3>
          <span className="text-[12px] text-[#71717A]">
            Showing {filtered.length} of {PROPERTIES.length} curated listings
          </span>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((property, idx) => (
              <BlurFade key={property.id} delay={idx * 0.05} yOffset={16}>
                <PropertyCard
                  property={property}
                  onSelect={onSelectProperty}
                />
              </BlurFade>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-black/15 bg-white p-10 text-center">
            <p className="text-[14px] font-medium text-[#111111]">
              No residences match these exact filters.
            </p>
            <button
              type="button"
              onClick={handleClear}
              className="btn-press mt-3 rounded-md bg-[#111111] px-4 py-2 text-[12px] font-medium text-white"
            >
              Reset all filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
