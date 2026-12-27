"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ArrowDownRight, ArrowRight, Gauge, Layers, Sparkles, Zap } from "lucide-react";
import { WebGLGuard } from "./WebGLGuard";
import { scrollToSection } from "./SmoothScroll";
import { PERFORMANCE_CURVE } from "@/data/analytics";

gsap.registerPlugin(ScrollTrigger);

const ScrollScene = dynamic(() => import("./three/ScrollScene"), {
  ssr: false,
  loading: () => null,
});

interface StoryBeat {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  align: "left" | "right" | "center";
  range: [number, number];
  specs?: Array<{ label: string; value: string }>;
  icon?: React.ReactNode;
}

const STORY_BEATS: StoryBeat[] = [
  {
    id: "exterior",
    eyebrow: "01 · The Exterior",
    title: "Sculpted by airflow.",
    subtitle:
      "Muscular rear haunches, recessed wheel wells, and an uninterrupted flyline that cuts drag while generating natural high-speed poise.",
    align: "left",
    range: [0.16, 0.36],
    specs: [
      { label: "Drag Coeff.", value: "0.29 Cd" },
      { label: "Width", value: "1,900 mm" },
      { label: "Wheelbase", value: "2,450 mm" },
    ],
    icon: <Sparkles className="h-3.5 w-3.5 text-[#d5001c]" />,
  },
  {
    id: "engineering",
    eyebrow: "02 · Engineering",
    title: "Precision beneath every millimeter.",
    subtitle:
      "Cross-drilled ceramic composite rotors, 6-piston monobloc calipers, and active intake louvers engineered for repeatable lap-after-lap composure.",
    align: "right",
    range: [0.4, 0.56],
    specs: [
      { label: "Front Rotor", value: "420 mm PCCB" },
      { label: "Steering", value: "Rear-Axle Active" },
      { label: "Chassis", value: "PASM Sport" },
    ],
    icon: <Layers className="h-3.5 w-3.5 text-[#d5001c]" />,
  },
  {
    id: "interior",
    eyebrow: "03 · The Interior",
    title: "Built around the horizon.",
    subtitle:
      "Five-dial digital instrumentation anchored by a central red tachometer, sculpted sport bucket seats, and tactile metallic switchgear.",
    align: "left",
    range: [0.59, 0.74],
    specs: [
      { label: "Cluster", value: "12.6\" Curved" },
      { label: "Trim", value: "Club Leather" },
      { label: "Audio", value: "Burmester 3D" },
    ],
    icon: <Gauge className="h-3.5 w-3.5 text-[#d5001c]" />,
  },
];

export function ScrollExperience({
  onOpenBooking,
}: {
  onOpenBooking: (vehicleName?: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [sceneReady, setSceneReady] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Ensure loader always dismisses even if WebGL is slow or unavailable
    const fallbackTimer = setTimeout(() => {
      setShowLoader(false);
    }, 1800);
    return () => clearTimeout(fallbackTimer);
  }, []);

  useEffect(() => {
    if (sceneReady) {
      const t = setTimeout(() => setShowLoader(false), 380);
      return () => clearTimeout(t);
    }
  }, [sceneReady]);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.45,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          setProgress(self.progress);
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const heroOpacity = Math.max(0, Math.min(1, 1 - progress / 0.13));
  const perfOpacity = Math.max(
    0,
    Math.min(1, (progress - 0.72) / 0.05) * Math.min(1, (0.89 - progress) / 0.05)
  );
  const revealOpacity = Math.max(0, Math.min(1, (progress - 0.87) / 0.07));

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative h-[580vh] w-full bg-[#050506]"
    >
      {/* Premium Initial Loader */}
      {showLoader && (
        <div
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050506] transition-opacity duration-700 ${
            sceneReady ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <div className="relative flex flex-col items-center">
            <div className="h-14 w-14 animate-spin rounded-full border border-white/15 border-t-[#d5001c]" />
            <p className="mt-6 font-display text-sm uppercase tracking-[0.42em] text-[#f2f4f7]">
              GOOD WHEELS
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.3em] text-[#7c828f]">
              Preparing 3D Showroom
            </p>
          </div>
        </div>
      )}

      {/* Sticky Continuous WebGL 3D Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <WebGLGuard fallbackImage="/img/911-carrera.webp" fallbackLabel="GOOD WHEELS 3D Porsche Showcase">
            <ScrollScene
              progressRef={progressRef}
              onReady={() => setSceneReady(true)}
            />
          </WebGLGuard>
        </div>

        {/* Subtle radial edge vignette so typography always pops */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 85% 75% at 50% 48%, transparent 32%, rgba(5,5,6,0.72) 100%)",
          }}
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#050506]/80 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050506] via-[#050506]/40 to-transparent" />

        {/* Vertical Scroll Progress Indicator */}
        <div className="pointer-events-none fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex">
          <div className="relative h-28 w-[1.5px] bg-white/15">
            <div
              className="absolute left-0 top-0 w-full bg-[#d5001c]"
              style={{ height: `${Math.min(100, progress * 100)}%` }}
            />
          </div>
          <span className="font-mono text-[9px] tracking-[0.18em] text-[#8a8f9b]">
            {String(Math.round(progress * 100)).padStart(2, "0")}%
          </span>
        </div>

        {/* HERO OVERLAY (progress 0.00 → 0.13) */}
        <div
          className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between px-6 pb-10 pt-28 md:px-12 lg:px-16"
          style={{
            opacity: heroOpacity,
            transform: `translateY(${-progress * 90}px)`,
            visibility: heroOpacity < 0.01 ? "hidden" : "visible",
          }}
        >
          <div className="mx-auto w-full max-w-[1440px]">
            <p className="font-mono text-[10px] uppercase tracking-[0.38em] text-[#c7cbd4]">
              Obsidian Collection · 911 Series
            </p>
            <h1 className="mt-3 font-display text-[clamp(3rem,8vw,7.2rem)] font-semibold uppercase leading-[0.88] tracking-[-0.04em] text-[#f2f4f7]">
              GOOD WHEELS
            </h1>
            <p className="mt-3 font-display text-[clamp(1.1rem,2.3vw,1.9rem)] font-normal uppercase tracking-[0.22em] text-[#d5001c]">
              The Art of Driving.
            </p>
          </div>

          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-md">
              <p className="text-sm font-light leading-relaxed text-[#cfd3dc] md:text-base">
                Experience performance. Discover perfection. An interactive 3D
                automotive sanctuary engineered around precision, heritage, and
                velocity.
              </p>
              <div className="pointer-events-auto mt-6 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => scrollToSection("collection")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#d5001c] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-[#ff1e38]"
                >
                  Explore Collection
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => onOpenBooking("Porsche 911 Turbo S")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-black/45 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f2f4f7] backdrop-blur-md transition hover:border-white hover:bg-white/10"
                >
                  Book a Private Viewing
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-[#b4b9c4]">
              <span className="inline-block h-8 w-[1px] bg-gradient-to-b from-transparent via-[#d5001c] to-white" />
              <span>Scroll to tour the 911</span>
            </div>
          </div>
        </div>

        {/* STORY BEATS: Exterior, Engineering, Interior */}
        {STORY_BEATS.map((beat) => {
          const [start, end] = beat.range;
          const fadeIn = Math.max(0, Math.min(1, (progress - start) / 0.04));
          const fadeOut = Math.max(0, Math.min(1, (end - progress) / 0.04));
          const op = fadeIn * fadeOut;
          const offsetY = (1 - op) * 26;

          const alignCls =
            beat.align === "right"
              ? "md:items-end md:text-right"
              : "md:items-start md:text-left";

          return (
            <div
              key={beat.id}
              className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-center px-6 md:px-14 lg:px-20"
              style={{
                opacity: op,
                transform: `translateY(${offsetY}px)`,
                visibility: op < 0.01 ? "hidden" : "visible",
              }}
            >
              <div className={`mx-auto flex w-full max-w-[1440px] flex-col ${alignCls}`}>
                <div className="max-w-lg glass-panel rounded-2xl p-6 md:p-8">
                  <div
                    className={`flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.32em] text-[#c7cbd4] ${
                      beat.align === "right" ? "md:justify-end" : ""
                    }`}
                  >
                    {beat.icon}
                    <span>{beat.eyebrow}</span>
                  </div>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-white md:text-5xl">
                    {beat.title}
                  </h2>
                  <p className="mt-3 text-sm font-light leading-relaxed text-[#cfd3dc]">
                    {beat.subtitle}
                  </p>
                  {beat.specs && (
                    <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
                      {beat.specs.map((s) => (
                        <div key={s.label}>
                          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#8a8f9b]">
                            {s.label}
                          </p>
                          <p className="mt-1 font-display text-sm font-medium text-white md:text-base">
                            {s.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* SECTION 4 — PERFORMANCE (Animated Stats + Live Telemetry Chart) */}
        <div
          className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-end px-6 pb-12 md:px-14 lg:px-20"
          style={{
            opacity: perfOpacity,
            transform: `translateY(${(1 - perfOpacity) * 32}px)`,
            visibility: perfOpacity < 0.01 ? "hidden" : "visible",
          }}
        >
          <div className="mx-auto grid w-full max-w-[1440px] gap-6 lg:grid-cols-12 lg:items-end">
            <div className="glass-panel rounded-2xl p-6 lg:col-span-6 md:p-8">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.32em] text-[#d5001c]">
                <Zap className="h-3.5 w-3.5" />
                <span>04 · Performance · 911 Turbo S</span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-white md:text-5xl">
                640 HP. Zero hesitation.
              </h2>
              <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-4">
                {[
                  { label: "0–100 km/h", value: "2.7s" },
                  { label: "Top Speed", value: "330" },
                  { label: "Peak Torque", value: "800 Nm" },
                  { label: "Output", value: "640 HP" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#8a8f9b]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pointer-events-auto glass-panel rounded-2xl p-5 lg:col-span-6">
              <div className="mb-3 flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#cfd3dc]">
                  Dyno Curve · Power (HP) vs Torque (Nm)
                </p>
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#8a8f9b]">
                  Demo Spec Curve
                </span>
              </div>
              <div className="h-36 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={PERFORMANCE_CURVE}>
                    <defs>
                      <linearGradient id="hpGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#d5001c" stopOpacity={0.55} />
                        <stop offset="95%" stopColor="#d5001c" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="rpm"
                      stroke="#6f7582"
                      tick={{ fontSize: 10, fill: "#8a8f9b" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis hide domain={[0, 880]} />
                    <Tooltip
                      contentStyle={{
                        background: "rgba(10,10,13,0.92)",
                        border: "1px solid rgba(255,255,255,0.14)",
                        borderRadius: "10px",
                        fontSize: "11px",
                        color: "#fff",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="torque"
                      name="Torque (Nm)"
                      stroke="#c9ced6"
                      strokeWidth={1.6}
                      fill="transparent"
                    />
                    <Area
                      type="monotone"
                      dataKey="hp"
                      name="Power (HP)"
                      stroke="#d5001c"
                      strokeWidth={2}
                      fill="url(#hpGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 5 — THE GRAND REVEAL */}
        <div
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-end px-6 pb-16 text-center"
          style={{
            opacity: revealOpacity,
            transform: `translateY(${(1 - revealOpacity) * 32}px)`,
            visibility: revealOpacity < 0.01 ? "hidden" : "visible",
          }}
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.38em] text-[#d5001c]">
            05 · The Grand Reveal
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl font-semibold uppercase tracking-[-0.03em] text-white md:text-6xl">
            Step Inside Good Wheels.
          </h2>
          <p className="mt-3 max-w-lg text-sm font-light text-[#cfd3dc]">
            Configure your bespoke build in 3D, compare showroom allocations, or
            reserve a private evening viewing.
          </p>
          <div className="pointer-events-auto mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => scrollToSection("configurator")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#f2f4f7] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#050506] transition hover:bg-[#d5001c] hover:text-white"
            >
              Launch 3D Configurator
              <ArrowDownRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => onOpenBooking()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-black/55 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-md transition hover:border-white"
            >
              Reserve Private Viewing
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
