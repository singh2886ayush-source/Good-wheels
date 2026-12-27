"use client";

import React, { useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Star, X } from "lucide-react";
import {
  EXCLUSIVE_OFFERS,
  JOURNAL_ARTICLES,
  TESTIMONIALS,
  type JournalArticle,
} from "@/data/content";
import type { Vehicle } from "@/data/vehicles";

export function BrandSections({
  vehicles,
  onOpenBooking,
  onViewVehicle,
}: {
  vehicles: Vehicle[];
  onOpenBooking: (vehicleName?: string) => void;
  onViewVehicle: (vehicle: Vehicle) => void;
}) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);

  const scrollReviews = (dir: number) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({ left: dir * 380, behavior: "smooth" });
  };

  return (
    <>
      {/* ABOUT GOOD WHEELS — Manifesto & Origin (per scroll-site-generator brand-page.md) */}
      <section
        id="about"
        className="border-t border-white/[0.06] bg-[#07070a] py-28 lg:py-36"
      >
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="max-w-4xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#d5001c]">
              About Good Wheels
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,5.5vw,4.7rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-white">
              More Than Cars.
              <br />A Passion for Performance.
            </h2>
          </div>

          <div className="mt-16 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-base font-light leading-relaxed text-[#cfd3dc]">
                GOOD WHEELS was conceived as an architectural sanctuary for
                collectors, first-time Porsche owners, and driving purists. Every
                vehicle in our gallery is hand-selected for provenance,
                specification taste, and mechanical integrity.
              </p>
              <p className="mt-5 text-sm font-light leading-relaxed text-[#9ea4b2]">
                From Paint-to-Sample consultations and transparent ownership
                economics to quiet private evening handovers, our specialists
                replace high-pressure sales floors with calm automotive expertise.
              </p>

              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
                {[
                  { value: "111-Pt", label: "Inspection" },
                  { value: "1:1", label: "Concierge" },
                  { value: "100%", label: "Transparency" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-2xl font-semibold text-white md:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#8a8f9b]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl lg:col-span-7">
              <img
                src="/img/911-turbo-s.webp"
                alt="GOOD WHEELS luxury showroom"
                className="img-blend aspect-[16/9] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* EXCLUSIVE OFFERS — Asymmetric editorial feature bands */}
      <section className="border-t border-white/[0.06] bg-[#050506] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#d5001c]">
                Exclusive Privileges
              </p>
              <h2 className="mt-2 font-display text-4xl font-semibold tracking-[-0.03em] text-white md:text-5xl">
                Curated Showroom Offers.
              </h2>
            </div>
            <p className="text-xs text-[#8a8f9b]">
              Indicative demo programmes — confirm availability directly with the showroom.
            </p>
          </div>

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {EXCLUSIVE_OFFERS.map((offer) => {
              const v = vehicles.find((item) => item.id === offer.vehicleId);
              return (
                <div
                  key={offer.id}
                  className="grid items-center gap-8 py-10 lg:grid-cols-12"
                >
                  <div className="overflow-hidden rounded-2xl lg:col-span-4">
                    <img
                      src={offer.image}
                      alt={offer.title}
                      className="aspect-[16/10] w-full object-cover transition duration-700 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="lg:col-span-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#d5001c]">
                      {offer.eyebrow}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-white md:text-3xl">
                      {offer.title}
                    </h3>
                    <p className="mt-3 text-sm font-light leading-relaxed text-[#a8adb9]">
                      {offer.description}
                    </p>
                  </div>
                  <div className="flex flex-col items-start gap-3 lg:col-span-3 lg:items-end lg:text-right">
                    <p className="font-mono text-xs text-white">{offer.detail}</p>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#8a8f9b]">
                      {offer.availability}
                    </p>
                    <button
                      onClick={() => onOpenBooking(v?.name)}
                      className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:border-[#d5001c] hover:bg-[#d5001c]"
                    >
                      Enquire Now
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS — Horizontal animated carousel (clearly marked demo) */}
      <section className="border-t border-white/[0.06] bg-[#07070a] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#d5001c]">
                Driver Voices · Illustrative Demo
              </p>
              <h2 className="mt-2 font-display text-4xl font-semibold tracking-[-0.03em] text-white md:text-5xl">
                Reflections From the Garage.
              </h2>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => scrollReviews(-1)}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white transition hover:border-white"
                aria-label="Previous review"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => scrollReviews(1)}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white transition hover:border-white"
                aria-label="Next review"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 no-scrollbar"
          >
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="glass-panel flex min-w-[320px] max-w-[400px] snap-start flex-col justify-between rounded-3xl p-7 sm:min-w-[380px]"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#d5001c]">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-5 text-sm font-light leading-relaxed text-[#e2e5eb]">
                    “{t.quote}”
                  </p>
                </div>
                <div className="mt-8 border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-base font-medium text-white">
                      {t.name} · {t.city}
                    </p>
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#8a8f9b]">
                      {t.date}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#9ea4b2]">{t.vehicle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AUTOMOTIVE JOURNAL */}
      <section className="border-t border-white/[0.06] bg-[#050506] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="mb-12">
            <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#d5001c]">
              Editorial
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-[-0.03em] text-white md:text-5xl">
              The Automotive Journal.
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {JOURNAL_ARTICLES.map((art) => (
              <article
                key={art.id}
                onClick={() => setActiveArticle(art)}
                className="group flex cursor-pointer flex-col"
              >
                <div className="overflow-hidden rounded-2xl border border-white/10">
                  <img
                    src={art.image}
                    alt={art.title}
                    className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="mt-5 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8a8f9b]">
                  <span className="text-[#d5001c]">{art.category}</span>
                  <span>·</span>
                  <span>{art.date}</span>
                  <span>·</span>
                  <span>{art.readTime}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-medium leading-snug text-white transition group-hover:text-[#d5001c]">
                  {art.title}
                </h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-[#a8adb9]">
                  {art.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#e6e8ed]">
                  Read Essay
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Journal Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="glass-panel-strong relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 md:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveArticle(null)}
              className="absolute right-5 top-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white hover:bg-[#d5001c]"
              aria-label="Close article"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#d5001c]">
              {activeArticle.category} · {activeArticle.date} · {activeArticle.readTime}
            </p>
            <h3 className="mt-3 font-display text-3xl font-semibold text-white">
              {activeArticle.title}
            </h3>
            <img
              src={activeArticle.image}
              alt={activeArticle.title}
              className="mt-6 aspect-[16/9] w-full rounded-2xl object-cover"
            />
            <div className="mt-6 space-y-4 text-sm font-light leading-relaxed text-[#d4d7dd]">
              {activeArticle.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-8 border-t border-white/10 pt-5 flex justify-end">
              <button
                onClick={() => {
                  setActiveArticle(null);
                  onViewVehicle(vehicles[0]);
                }}
                className="cursor-pointer rounded-full bg-[#f2f4f7] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#050506] hover:bg-[#d5001c] hover:text-white"
              >
                Explore 911 Collection
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
