"use client";

import React from "react";
import { Logo } from "./Logo";
import { scrollToSection } from "./SmoothScroll";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#040405] pt-20 pb-10">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="grid gap-12 pb-16 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo size="lg" />
            <p className="mt-5 max-w-sm text-sm font-light leading-relaxed text-[#8a8f9b]">
              THE ART OF DRIVING. A futuristic luxury showroom dedicated to
              curated Porsche icons, interactive 3D commissioning, and transparent
              automotive intelligence.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.26em] text-white">
              Showroom
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-[#8a8f9b]">
              {[
                { label: "3D Showcase", id: "hero" },
                { label: "Configurator", id: "configurator" },
                { label: "Collection", id: "collection" },
                { label: "Virtual Showroom", id: "virtual-showroom" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="cursor-pointer transition hover:text-white"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.26em] text-white">
              Intelligence
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-[#8a8f9b]">
              {[
                { label: "Live Analytics", id: "analytics" },
                { label: "Compare Cars", id: "tools" },
                { label: "Model Finder", id: "tools" },
                { label: "EMI Calculator", id: "tools" },
              ].map((link, i) => (
                <li key={`${link.label}-${i}`}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="cursor-pointer transition hover:text-white"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.26em] text-white">
              Concierge (Demo)
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-[#8a8f9b]">
              <li>Level 1, Obsidian Promenade, Worli</li>
              <li>Mumbai 400018, India</li>
              <li>+91 98200 00000</li>
              <li>concierge@goodwheels.example</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 text-[11px] text-[#6d7380] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} GOOD WHEELS. All rights reserved.</p>
          <p>
            Concept showroom experience. All pricing, reviews, offers, and
            analytics represent illustrative demo data — not official Porsche AG
            quotations or affiliation.
          </p>
        </div>
      </div>
    </footer>
  );
}
