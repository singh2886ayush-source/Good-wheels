"use client";

import React, { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { SHOWROOM_BAYS } from "@/data/content";
import type { Vehicle } from "@/data/vehicles";

export function VirtualShowroom({
  vehicles,
  onViewVehicle,
}: {
  vehicles: Vehicle[];
  onViewVehicle: (vehicle: Vehicle) => void;
}) {
  const [activeBayIdx, setActiveBayIdx] = useState(0);
  const [activeHotspotIdx, setActiveHotspotIdx] = useState<number>(0);

  const bay = SHOWROOM_BAYS[activeBayIdx];
  const hotspot = bay.hotspots[activeHotspotIdx] || bay.hotspots[0];
  const linkedVehicle = vehicles.find((v) => v.id === bay.vehicleId);

  return (
    <section
      id="virtual-showroom"
      className="border-t border-white/[0.06] bg-[#050506] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#d5001c]">
              Virtual Showroom
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-[-0.03em] text-white md:text-5xl">
              Walk Every Gallery Bay.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {SHOWROOM_BAYS.map((b, idx) => (
              <button
                key={b.id}
                onClick={() => {
                  setActiveBayIdx(idx);
                  setActiveHotspotIdx(0);
                }}
                className={`cursor-pointer rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition ${
                  idx === activeBayIdx
                    ? "bg-[#f2f4f7] text-[#050506]"
                    : "border border-white/14 text-[#a8adb9] hover:border-white/35 hover:text-white"
                }`}
              >
                {b.bayNumber}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Interactive Panoramic Bay View with Hotspots */}
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-white/10 bg-[#08080b] lg:col-span-8">
            <img
              key={bay.id}
              src={bay.image}
              alt={bay.name}
              className="h-full w-full object-cover transition duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050506]/80 via-transparent to-[#050506]/30" />

            {bay.hotspots.map((hs, idx) => (
              <button
                key={hs.label}
                onClick={() => setActiveHotspotIdx(idx)}
                style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                className={`group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition ${
                  idx === activeHotspotIdx ? "z-20 scale-110" : "z-10 opacity-85 hover:opacity-100"
                }`}
                aria-label={`Inspect ${hs.label}`}
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full border backdrop-blur-md ${
                    idx === activeHotspotIdx
                      ? "border-[#d5001c] bg-[#d5001c] text-white shadow-[0_0_24px_rgba(213,0,28,0.8)]"
                      : "border-white/60 bg-black/60 text-white"
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-white" />
                </span>
              </button>
            ))}

            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#d5001c]">
                  {bay.bayNumber} · {bay.name}
                </p>
                <p className="mt-1 font-display text-xl text-white md:text-2xl">
                  {bay.subtitle}
                </p>
              </div>
              {linkedVehicle && (
                <button
                  onClick={() => onViewVehicle(linkedVehicle)}
                  className="hidden cursor-pointer items-center gap-2 rounded-full bg-black/65 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md transition hover:bg-[#d5001c] sm:inline-flex"
                >
                  Inspect Spec Sheet
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Bay Inspection Dossier */}
          <div className="glass-panel flex flex-col justify-between rounded-3xl p-6 lg:col-span-4">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[#9ea4b2]">
                <MapPin className="h-3.5 w-3.5 text-[#d5001c]" />
                <span>Lighting & Architecture</span>
              </div>
              <p className="mt-2 text-sm font-light text-[#cfd3dc]">
                {bay.ambientNote}
              </p>

              <div className="mt-6 space-y-2.5">
                {bay.hotspots.map((hs, idx) => (
                  <button
                    key={hs.label}
                    onClick={() => setActiveHotspotIdx(idx)}
                    className={`w-full cursor-pointer rounded-2xl border p-4 text-left transition ${
                      idx === activeHotspotIdx
                        ? "border-[#d5001c] bg-white/[0.06]"
                        : "border-white/10 bg-white/[0.02] hover:border-white/25"
                    }`}
                  >
                    <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#d5001c]">
                      Hotspot 0{idx + 1}
                    </p>
                    <p className="mt-1 font-display text-base font-medium text-white">
                      {hs.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#a8adb9]">
                      {hs.detail}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {hotspot && linkedVehicle && (
              <button
                onClick={() => onViewVehicle(linkedVehicle)}
                className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#f2f4f7] py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#050506] transition hover:bg-[#d5001c] hover:text-white"
              >
                Explore {linkedVehicle.name}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
