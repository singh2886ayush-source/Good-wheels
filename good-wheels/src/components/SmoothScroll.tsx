"use client";

import { ReactNode, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/**
 * Lenis smooth scroll wired into GSAP's ticker so ScrollTrigger and Lenis
 * share one clock — the standard recipe for buttery scrub animations.
 * Adapted from the scroll-site-generator skill's SmoothScroll asset.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Expose globally so nav anchor jumps stay synced with Lenis
    (window as unknown as { __gwLenis?: Lenis }).__gwLenis = lenis;

    return () => {
      gsap.ticker.remove(raf);
      delete (window as unknown as { __gwLenis?: Lenis }).__gwLenis;
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}

export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const lenis = (window as unknown as { __gwLenis?: Lenis }).__gwLenis;
  if (lenis) {
    lenis.scrollTo(target, { offset: -20, duration: 1.15 });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
}
