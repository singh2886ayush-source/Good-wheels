"use client";

import React, { useEffect, useState } from "react";
import { Heart, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { scrollToSection } from "./SmoothScroll";

interface NavbarProps {
  wishlistCount: number;
  compareCount: number;
  onOpenWishlist: () => void;
  onOpenBooking: (vehicleName?: string) => void;
}

const NAV_LINKS = [
  { label: "Home", id: "hero" },
  { label: "Collection", id: "collection" },
  { label: "Compare", id: "tools" },
  { label: "Analytics", id: "analytics" },
  { label: "About Us", id: "about" },
  { label: "Contact", id: "contact" },
];

export function Navbar({
  wishlistCount,
  compareCount,
  onOpenWishlist,
  onOpenBooking,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#050506]/92 backdrop-blur-xl border-b border-white/[0.08] py-3.5"
          : "bg-gradient-to-b from-[#050506]/85 via-[#050506]/35 to-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 lg:px-10">
        <button
          onClick={() => handleNav("hero")}
          className="cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#d5001c]"
          aria-label="GOOD WHEELS Home"
        >
          <Logo size="md" animated />
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              className="group relative cursor-pointer text-[11px] font-medium uppercase tracking-[0.22em] text-[#c7cbd4] transition-colors hover:text-white"
            >
              {link.label}
              {link.id === "tools" && compareCount > 0 && (
                <span className="ml-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#d5001c] px-1 text-[9px] font-semibold text-white">
                  {compareCount}
                </span>
              )}
              <span className="absolute -bottom-1.5 left-0 h-[1.5px] w-0 bg-[#d5001c] transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenWishlist}
            className="relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-[#e6e8ed] transition hover:border-white/30 hover:bg-white/[0.08]"
            aria-label={`Open wishlist (${wishlistCount} saved)`}
          >
            <Heart className="h-4 w-4" strokeWidth={1.6} />
            {wishlistCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#d5001c] px-1 text-[9px] font-semibold text-white">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            onClick={() => onOpenBooking()}
            className="hidden cursor-pointer items-center gap-2 rounded-full bg-[#f2f4f7] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#050506] transition hover:bg-[#d5001c] hover:text-white sm:inline-flex"
          >
            Book a Viewing
          </button>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/12 text-white lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#050506]/96 px-6 pb-7 pt-4 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className="flex cursor-pointer items-center justify-between border-b border-white/[0.06] pb-3 text-left text-xs uppercase tracking-[0.24em] text-[#e2e5eb]"
              >
                <span>{link.label}</span>
                {link.id === "tools" && compareCount > 0 && (
                  <span className="rounded-full bg-[#d5001c] px-2 py-0.5 text-[10px] font-semibold text-white">
                    {compareCount}
                  </span>
                )}
              </button>
            ))}
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="mt-2 w-full cursor-pointer rounded-full bg-[#d5001c] py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white"
            >
              Book a Viewing
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
