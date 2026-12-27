"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { Rotate3d, Check, Eye, ArrowUpRight, RotateCcw } from "lucide-react";
import {
  CALIPER_OPTIONS,
  INTERIOR_OPTIONS,
  PAINT_OPTIONS,
  TRIM_OPTIONS,
  WHEEL_OPTIONS,
} from "@/data/vehicles";
import { formatINR } from "@/lib/format";
import { WebGLGuard } from "./WebGLGuard";

const ConfiguratorScene = dynamic(() => import("./three/ConfiguratorScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#070709]">
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border border-white/15 border-t-[#d5001c]" />
        <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#8a8f9b]">
          Loading 3D Configurator
        </span>
      </div>
    </div>
  ),
});

export function Configurator({
  onRequestQuote,
}: {
  onRequestQuote: (summary: string) => void;
}) {
  const [paintId, setPaintId] = useState(PAINT_OPTIONS[0].id);
  const [wheelId, setWheelId] = useState(WHEEL_OPTIONS[2].id);
  const [interiorId, setInteriorId] = useState(INTERIOR_OPTIONS[0].id);
  const [trimId, setTrimId] = useState(TRIM_OPTIONS[1].id);
  const [caliperId, setCaliperId] = useState(CALIPER_OPTIONS[0].id);
  const [viewMode, setViewMode] = useState<"exterior" | "interior">("exterior");
  const [activeTab, setActiveTab] = useState<
    "trim" | "paint" | "wheels" | "interior"
  >("paint");

  const paint = PAINT_OPTIONS.find((p) => p.id === paintId) || PAINT_OPTIONS[0];
  const wheel = WHEEL_OPTIONS.find((w) => w.id === wheelId) || WHEEL_OPTIONS[0];
  const interior =
    INTERIOR_OPTIONS.find((i) => i.id === interiorId) || INTERIOR_OPTIONS[0];
  const trim = TRIM_OPTIONS.find((t) => t.id === trimId) || TRIM_OPTIONS[0];
  const caliper =
    CALIPER_OPTIONS.find((c) => c.id === caliperId) || CALIPER_OPTIONS[0];

  const totalPrice = useMemo(
    () =>
      trim.basePriceINR +
      paint.priceDelta +
      wheel.priceDelta +
      interior.priceDelta +
      caliper.priceDelta,
    [trim, paint, wheel, interior, caliper]
  );

  const resetConfig = () => {
    setPaintId(PAINT_OPTIONS[0].id);
    setWheelId(WHEEL_OPTIONS[0].id);
    setInteriorId(INTERIOR_OPTIONS[0].id);
    setTrimId(TRIM_OPTIONS[0].id);
    setCaliperId(CALIPER_OPTIONS[0].id);
    setViewMode("exterior");
  };

  return (
    <section
      id="configurator"
      className="relative border-t border-white/[0.06] bg-[#050506] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#d5001c]">
              Interactive Atelier
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-[-0.03em] text-white md:text-5xl">
              Commission Your 911.
            </h2>
            <p className="mt-3 max-w-xl text-sm font-light text-[#a8adb9]">
              Drag to orbit 360° around the real-time WebGL model. Every paint,
              forged wheel, caliper, aero wing, and cabin finish updates
              instantly. Indicative pricing shown in INR.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode("exterior")}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition ${
                viewMode === "exterior"
                  ? "bg-[#f2f4f7] text-[#050506]"
                  : "border border-white/14 text-[#b4b9c4] hover:text-white"
              }`}
            >
              <Rotate3d className="h-3.5 w-3.5" />
              Exterior 360°
            </button>
            <button
              onClick={() => setViewMode("interior")}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition ${
                viewMode === "interior"
                  ? "bg-[#f2f4f7] text-[#050506]"
                  : "border border-white/14 text-[#b4b9c4] hover:text-white"
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              Cockpit View
            </button>
            <button
              onClick={resetConfig}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/14 text-[#b4b9c4] transition hover:border-white/30 hover:text-white"
              title="Reset configuration"
              aria-label="Reset configuration"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Interactive 3D Stage */}
          <div className="relative h-[430px] overflow-hidden rounded-3xl border border-white/10 bg-[#070709] sm:h-[520px] lg:col-span-8 lg:h-[600px]">
            <WebGLGuard
              fallbackImage="/img/911-turbo-s.webp"
              fallbackLabel="Porsche 911 Configurator"
            >
              <ConfiguratorScene
                paint={paint}
                wheel={wheel}
                interior={interior}
                trim={trim}
                caliper={caliper}
                viewMode={viewMode}
              />
            </WebGLGuard>

            {/* Bottom Floating Spec Bar */}
            <div className="pointer-events-none absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/65 px-5 py-3 backdrop-blur-xl">
              <div className="flex flex-wrap items-center gap-6">
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-[#8a8f9b]">
                    Output
                  </span>
                  <span className="font-display text-base font-medium text-white">
                    {trim.powerHP} HP
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-[#8a8f9b]">
                    0–100 km/h
                  </span>
                  <span className="font-display text-base font-medium text-white">
                    {trim.zeroToHundred.toFixed(1)} s
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-[#8a8f9b]">
                    Top Speed
                  </span>
                  <span className="font-display text-base font-medium text-white">
                    {trim.topSpeedKmh} km/h
                  </span>
                </div>
              </div>
              <span className="hidden font-mono text-[9px] uppercase tracking-[0.22em] text-[#9ea4b2] sm:block">
                Drag to rotate · Scroll to zoom
              </span>
            </div>
          </div>

          {/* Configuration Panel */}
          <div className="glass-panel flex flex-col justify-between rounded-3xl p-6 lg:col-span-4">
            <div>
              {/* Tabs */}
              <div className="grid grid-cols-4 gap-1 rounded-full border border-white/10 bg-black/40 p-1">
                {(["trim", "paint", "wheels", "interior"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => {
                      setActiveTab(tab);
                      setViewMode(tab === "interior" ? "interior" : "exterior");
                    }}
                    className={`cursor-pointer rounded-full py-2 text-[10px] font-medium uppercase tracking-[0.16em] transition ${
                      activeTab === tab
                        ? "bg-[#d5001c] text-white"
                        : "text-[#9ea4b2] hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="mt-6 min-h-[290px]">
                {activeTab === "trim" && (
                  <div className="space-y-3">
                    {TRIM_OPTIONS.map((t) => {
                      const active = t.id === trimId;
                      return (
                        <button
                          key={t.id}
                          onClick={() => setTrimId(t.id)}
                          className={`w-full cursor-pointer rounded-2xl border p-4 text-left transition ${
                            active
                              ? "border-[#d5001c] bg-white/[0.06]"
                              : "border-white/10 bg-white/[0.02] hover:border-white/25"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-display text-lg font-medium text-white">
                                {t.name}
                              </p>
                              <p className="mt-0.5 text-xs text-[#9ea4b2]">
                                {t.subtitle}
                              </p>
                            </div>
                            <span className="font-mono text-xs text-[#e2e5eb]">
                              {formatINR(t.basePriceINR, true)}
                            </span>
                          </div>
                          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8a8f9b]">
                            {t.powerHP} HP · {t.zeroToHundred}s · {t.topSpeedKmh} km/h
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}

                {activeTab === "paint" && (
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-white">
                        {paint.name}
                      </span>
                      <span className="font-mono text-xs text-[#9ea4b2]">
                        {paint.priceDelta === 0
                          ? "Included"
                          : `+ ${formatINR(paint.priceDelta, true)}`}
                      </span>
                    </div>
                    <div className="mt-4 grid grid-cols-4 gap-3">
                      {PAINT_OPTIONS.map((p) => {
                        const active = p.id === paintId;
                        return (
                          <button
                            key={p.id}
                            onClick={() => setPaintId(p.id)}
                            className={`group flex cursor-pointer flex-col items-center gap-1.5 rounded-xl border p-2 transition ${
                              active
                                ? "border-[#d5001c] bg-white/[0.06]"
                                : "border-white/10 hover:border-white/30"
                            }`}
                            aria-label={p.name}
                          >
                            <span
                              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/25 shadow-inner"
                              style={{ backgroundColor: p.hex }}
                            >
                              {active && (
                                <Check
                                  className={`h-4 w-4 ${
                                    p.hex === "#c4c1b9" ||
                                    p.hex === "#e6b800" ||
                                    p.hex === "#cfd6dc" ||
                                    p.hex === "#bcc2c9"
                                      ? "text-[#050506]"
                                      : "text-white"
                                  }`}
                                />
                              )}
                            </span>
                            <span className="text-[9px] uppercase tracking-[0.12em] text-[#9ea4b2]">
                              {p.tag}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-6 border-t border-white/10 pt-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8a8f9b]">
                        Brake Calipers · {caliper.name}
                      </p>
                      <div className="mt-3 flex items-center gap-2.5">
                        {CALIPER_OPTIONS.map((c) => (
                          <button
                            key={c.id}
                            onClick={() => setCaliperId(c.id)}
                            className={`h-8 flex-1 cursor-pointer rounded-full border transition ${
                              caliperId === c.id
                                ? "border-white ring-1 ring-[#d5001c]"
                                : "border-white/15 opacity-75 hover:opacity-100"
                            }`}
                            style={{ backgroundColor: c.hex }}
                            title={`${c.name}${c.priceDelta ? ` (+${formatINR(c.priceDelta, true)})` : ""}`}
                            aria-label={c.name}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "wheels" && (
                  <div className="space-y-3">
                    {WHEEL_OPTIONS.map((w) => {
                      const active = w.id === wheelId;
                      return (
                        <button
                          key={w.id}
                          onClick={() => setWheelId(w.id)}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border p-4 text-left transition ${
                            active
                              ? "border-[#d5001c] bg-white/[0.06]"
                              : "border-white/10 bg-white/[0.02] hover:border-white/25"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className="h-9 w-9 rounded-full border-2 border-white/30"
                              style={{ backgroundColor: w.finishHex }}
                            />
                            <div>
                              <p className="text-sm font-medium text-white">
                                {w.name}
                              </p>
                              <p className="text-[11px] uppercase tracking-[0.14em] text-[#8a8f9b]">
                                20/21-inch Forged
                              </p>
                            </div>
                          </div>
                          <span className="font-mono text-xs text-[#cfd3dc]">
                            {w.priceDelta === 0
                              ? "Incl."
                              : `+${formatINR(w.priceDelta, true)}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {activeTab === "interior" && (
                  <div className="space-y-3">
                    {INTERIOR_OPTIONS.map((intOpt) => {
                      const active = intOpt.id === interiorId;
                      return (
                        <button
                          key={intOpt.id}
                          onClick={() => setInteriorId(intOpt.id)}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border p-4 text-left transition ${
                            active
                              ? "border-[#d5001c] bg-white/[0.06]"
                              : "border-white/10 bg-white/[0.02] hover:border-white/25"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className="relative h-8 w-8 overflow-hidden rounded-full border border-white/25"
                              style={{ backgroundColor: intOpt.seatHex }}
                            >
                              <span
                                className="absolute bottom-0 right-0 h-3.5 w-3.5"
                                style={{ backgroundColor: intOpt.accentHex }}
                              />
                            </span>
                            <span className="text-sm font-medium text-white">
                              {intOpt.name}
                            </span>
                          </div>
                          <span className="font-mono text-xs text-[#cfd3dc]">
                            {intOpt.priceDelta === 0
                              ? "Incl."
                              : `+${formatINR(intOpt.priceDelta, true)}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Live Price Summary */}
            <div className="mt-6 border-t border-white/10 pt-5">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8a8f9b]">
                  Est. Configuration Total
                </span>
                <span className="font-display text-2xl font-semibold tracking-tight text-white">
                  {formatINR(totalPrice, true)}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-[#7c828f]">
                {formatINR(totalPrice)} · Indicative ex-showroom estimate (not a
                confirmed quotation)
              </p>
              <button
                onClick={() =>
                  onRequestQuote(
                    `${trim.name} · ${paint.name} · ${wheel.name} · ${interior.name} · ${caliper.name} Calipers (${formatINR(totalPrice, true)} est.)`
                  )
                }
                className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#f2f4f7] py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#050506] transition hover:bg-[#d5001c] hover:text-white"
              >
                Send Build to Advisor
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
