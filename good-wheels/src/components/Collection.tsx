"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowLeftRight,
  Clock,
  Heart,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import type { Vehicle } from "@/data/vehicles";
import { formatINR } from "@/lib/format";

interface CollectionProps {
  vehicles: Vehicle[];
  wishlist: string[];
  compareIds: string[];
  recentlyViewedIds: string[];
  onToggleWishlist: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onViewDetails: (vehicle: Vehicle) => void;
}

export function Collection({
  vehicles,
  wishlist,
  compareIds,
  recentlyViewedIds,
  onToggleWishlist,
  onToggleCompare,
  onViewDetails,
}: CollectionProps) {
  const [search, setSearch] = useState("");
  const [modelFamily, setModelFamily] = useState("All");
  const [year, setYear] = useState("All");
  const [transmission, setTransmission] = useState("All");
  const [fuel, setFuel] = useState("All");
  const [condition, setCondition] = useState("All");
  const [maxPriceCr, setMaxPriceCr] = useState(4.0);
  const [filtersOpen, setFiltersOpen] = useState(true);

  const filtered = useMemo(() => {
    return vehicles.filter((v) => {
      if (modelFamily !== "All" && v.modelFamily !== modelFamily) return false;
      if (year !== "All" && String(v.year) !== year) return false;
      if (transmission !== "All" && v.transmission !== transmission) return false;
      if (fuel !== "All" && v.fuel !== fuel) return false;
      if (condition !== "All" && v.condition !== condition) return false;
      if (v.priceINR > maxPriceCr * 10000000) return false;
      if (
        search.trim() &&
        !`${v.name} ${v.variant} ${v.colorName} ${v.engine}`
          .toLowerCase()
          .includes(search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [vehicles, modelFamily, year, transmission, fuel, condition, maxPriceCr, search]);

  const recentlyViewed = useMemo(
    () =>
      recentlyViewedIds
        .map((id) => vehicles.find((v) => v.id === id))
        .filter((v): v is Vehicle => Boolean(v)),
    [recentlyViewedIds, vehicles]
  );

  const families = ["All", ...Array.from(new Set(vehicles.map((v) => v.modelFamily)))];
  const years = ["All", ...Array.from(new Set(vehicles.map((v) => String(v.year)))).sort().reverse()];

  const resetFilters = () => {
    setSearch("");
    setModelFamily("All");
    setYear("All");
    setTransmission("All");
    setFuel("All");
    setCondition("All");
    setMaxPriceCr(4.0);
  };

  return (
    <section
      id="collection"
      className="border-t border-white/[0.06] bg-[#07070a] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#d5001c]">
              Curated Inventory · Demo Showcase
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-[-0.03em] text-white md:text-5xl">
              The Porsche Collection.
            </h2>
            <p className="mt-3 max-w-xl text-sm font-light text-[#a8adb9]">
              Filter across new allocations and curated low-mileage pre-owned
              examples. Prices displayed are indicative showroom estimates in INR.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8a8f9b]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search model, colour, engine..."
                className="w-64 rounded-full border border-white/12 bg-black/50 py-2.5 pl-9 pr-4 text-xs text-white placeholder-[#7c828f] outline-none transition focus:border-[#d5001c]"
              />
            </div>
            <button
              onClick={() => setFiltersOpen((p) => !p)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/14 bg-white/[0.03] px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] text-[#d4d7dd] transition hover:border-white/30"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Filters
            </button>
          </div>
        </div>

        {/* Advanced Filter Bar */}
        {filtersOpen && (
          <div className="glass-panel mt-8 rounded-2xl p-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
              <FilterSelect
                label="Model"
                value={modelFamily}
                onChange={setModelFamily}
                options={families}
              />
              <FilterSelect
                label="Year"
                value={year}
                onChange={setYear}
                options={years}
              />
              <FilterSelect
                label="Transmission"
                value={transmission}
                onChange={setTransmission}
                options={["All", "PDK Automatic", "Manual", "Single-Speed EV"]}
              />
              <FilterSelect
                label="Fuel Type"
                value={fuel}
                onChange={setFuel}
                options={["All", "Petrol", "Electric", "Hybrid"]}
              />
              <FilterSelect
                label="Condition"
                value={condition}
                onChange={setCondition}
                options={["All", "New", "Pre-Owned"]}
              />
              <div className="flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#8a8f9b]">
                    Max Price
                  </span>
                  <span className="font-mono text-[11px] text-white">
                    ₹{maxPriceCr.toFixed(1)} Cr
                  </span>
                </div>
                <input
                  type="range"
                  min={1.2}
                  max={4.0}
                  step={0.1}
                  value={maxPriceCr}
                  onChange={(e) => setMaxPriceCr(parseFloat(e.target.value))}
                  className="gw-slider my-3"
                />
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9ea4b2]">
                Showing {filtered.length} of {vehicles.length} vehicles
              </p>
              <button
                onClick={resetFilters}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#cfd3dc] transition hover:text-[#d5001c]"
              >
                <RotateCcw className="h-3 w-3" />
                Reset all
              </button>
            </div>
          </div>
        )}

        {/* Vehicle Grid — High-impact photography first, clean typographic hierarchy */}
        {filtered.length === 0 ? (
          <div className="mt-14 rounded-3xl border border-white/10 bg-white/[0.02] p-14 text-center">
            <p className="font-display text-2xl text-white">
              No vehicles match those exact criteria.
            </p>
            <p className="mt-2 text-sm text-[#8a8f9b]">
              Broaden your price range or clear one of the active filters.
            </p>
            <button
              onClick={resetFilters}
              className="mt-6 cursor-pointer rounded-full bg-[#d5001c] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white"
            >
              Show All Vehicles
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((v, idx) => {
              const saved = wishlist.includes(v.id);
              const compared = compareIds.includes(v.id);
              const featured = idx === 0 && filtered.length >= 4;

              return (
                <article
                  key={v.id}
                  className={`group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0b0f] transition duration-500 hover:border-white/25 ${
                    featured ? "md:col-span-2" : ""
                  }`}
                >
                  <div
                    className={`relative overflow-hidden bg-[#050506] ${
                      featured ? "aspect-[21/10]" : "aspect-[16/10]"
                    }`}
                  >
                    <img
                      src={v.image}
                      alt={`${v.name} in ${v.colorName}`}
                      className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f] via-transparent to-black/30" />

                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      <span className="rounded-full bg-black/65 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-[#f2f4f7] backdrop-blur-md">
                        {v.condition}
                      </span>
                      <span className="rounded-full bg-black/65 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-[#cfd3dc] backdrop-blur-md">
                        {v.availability}
                      </span>
                    </div>

                    <div className="absolute right-4 top-4 flex items-center gap-2">
                      <button
                        onClick={() => onToggleWishlist(v.id)}
                        className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition ${
                          saved
                            ? "border-[#d5001c] bg-[#d5001c] text-white"
                            : "border-white/20 bg-black/55 text-white hover:border-white"
                        }`}
                        aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
                      >
                        <Heart className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
                      </button>
                      <button
                        onClick={() => onToggleCompare(v.id)}
                        className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition ${
                          compared
                            ? "border-[#f2f4f7] bg-[#f2f4f7] text-[#050506]"
                            : "border-white/20 bg-black/55 text-white hover:border-white"
                        }`}
                        aria-label="Toggle compare"
                        title="Add to compare (up to 3)"
                      >
                        <ArrowLeftRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8a8f9b]">
                            {v.year} · {v.variant}
                          </p>
                          <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-white">
                            {v.name}
                          </h3>
                        </div>
                        <p className="whitespace-nowrap font-display text-xl font-semibold text-white">
                          {formatINR(v.priceINR, true)}
                        </p>
                      </div>

                      <div className="mt-5 grid grid-cols-3 gap-3 border-y border-white/[0.08] py-3.5 font-mono text-[10px] text-[#cfd3dc]">
                        <div>
                          <span className="block text-[8px] uppercase tracking-[0.2em] text-[#7c828f]">
                            Mileage
                          </span>
                          <span>{v.mileageKm.toLocaleString("en-IN")} km</span>
                        </div>
                        <div>
                          <span className="block text-[8px] uppercase tracking-[0.2em] text-[#7c828f]">
                            Fuel
                          </span>
                          <span>{v.fuel}</span>
                        </div>
                        <div>
                          <span className="block text-[8px] uppercase tracking-[0.2em] text-[#7c828f]">
                            Gearbox
                          </span>
                          <span className="truncate block">
                            {v.transmission === "PDK Automatic"
                              ? "PDK"
                              : v.transmission === "Single-Speed EV"
                              ? "EV Drive"
                              : v.transmission}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3">
                      <span className="text-xs text-[#8a8f9b]">
                        {v.powerHP} HP · {v.zeroToHundred}s 0–100
                      </span>
                      <button
                        onClick={() => onViewDetails(v)}
                        className="cursor-pointer rounded-full border border-white/20 px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:border-[#d5001c] hover:bg-[#d5001c]"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Recently Viewed Strip */}
        {recentlyViewed.length > 0 && (
          <div className="mt-16 border-t border-white/[0.08] pt-10">
            <div className="mb-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-[#9ea4b2]">
              <Clock className="h-3.5 w-3.5 text-[#d5001c]" />
              <span>Recently Viewed</span>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
              {recentlyViewed.map((v) => (
                <button
                  key={v.id}
                  onClick={() => onViewDetails(v)}
                  className="flex min-w-[260px] cursor-pointer items-center gap-4 rounded-2xl border border-white/10 bg-[#0c0c10] p-3 text-left transition hover:border-white/30"
                >
                  <img
                    src={v.image}
                    alt={v.name}
                    className="h-14 w-24 rounded-lg object-cover"
                  />
                  <div>
                    <p className="font-display text-sm font-medium text-white">
                      {v.name}
                    </p>
                    <p className="font-mono text-[11px] text-[#9ea4b2]">
                      {formatINR(v.priceINR, true)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  options: string[];
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#8a8f9b]">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="cursor-pointer rounded-xl border border-white/12 bg-black/55 px-3 py-2 text-xs text-white outline-none focus:border-[#d5001c]"
      >
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-[#0b0b0f]">
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}
