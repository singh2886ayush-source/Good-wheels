"use client";

import React, { useEffect, useState } from "react";
import { VEHICLES, type Vehicle } from "@/data/vehicles";
import SmoothScroll from "./SmoothScroll";
import { Navbar } from "./Navbar";
import { ScrollExperience } from "./ScrollExperience";
import { Configurator } from "./Configurator";
import { Collection } from "./Collection";
import { VirtualShowroom } from "./VirtualShowroom";
import { AnalyticsDashboard } from "./AnalyticsDashboard";
import { InteractiveTools } from "./InteractiveTools";
import { BrandSections } from "./BrandSections";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import {
  BookingModal,
  FloatingWhatsApp,
  VehicleDetailModal,
  WishlistDrawer,
} from "./Modals";

export default function ShowroomApp() {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>([]);
  const [compareIds, setCompareIds] = useState<string[]>([
    "v-911-carrera",
    "v-911-turbo-s",
  ]);
  const [activeVehicle, setActiveVehicle] = useState<Vehicle | null>(null);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [bookingState, setBookingState] = useState<{
    open: boolean;
    vehicle?: string;
    notes?: string;
  }>({ open: false });
  const [toast, setToast] = useState<string | null>(null);

  // Hydrate persisted wishlist & recently viewed safely
  useEffect(() => {
    try {
      const savedWish = localStorage.getItem("gw_wishlist");
      const savedRecent = localStorage.getItem("gw_recent");
      if (savedWish) setWishlist(JSON.parse(savedWish));
      if (savedRecent) setRecentlyViewedIds(JSON.parse(savedRecent));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 3200);
  };

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [id, ...prev];
      try {
        localStorage.setItem("gw_wishlist", JSON.stringify(next));
      } catch {
        // Ignore
      }
      showToast(exists ? "Removed from wishlist" : "Saved to wishlist");
      return next;
    });
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        showToast("You can compare up to 3 vehicles at once");
        return prev;
      }
      showToast("Added to side-by-side comparison");
      return [...prev, id];
    });
  };

  const handleViewDetails = (vehicle: Vehicle) => {
    setActiveVehicle(vehicle);
    setRecentlyViewedIds((prev) => {
      const next = [vehicle.id, ...prev.filter((id) => id !== vehicle.id)].slice(0, 6);
      try {
        localStorage.setItem("gw_recent", JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const openBooking = (vehicle?: string, notes?: string) => {
    setBookingState({ open: true, vehicle, notes });
  };

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[#050506] text-[#f2f4f7]">
        <Navbar
          wishlistCount={wishlist.length}
          compareCount={compareIds.length}
          onOpenWishlist={() => setWishlistOpen(true)}
          onOpenBooking={(v) => openBooking(v)}
        />

        <main>
          <ScrollExperience onOpenBooking={(v) => openBooking(v)} />

          <Configurator
            onRequestQuote={(summary) =>
              openBooking("Porsche 911 Turbo S", `Requested 3D Build: ${summary}`)
            }
          />

          <Collection
            vehicles={VEHICLES}
            wishlist={wishlist}
            compareIds={compareIds}
            recentlyViewedIds={recentlyViewedIds}
            onToggleWishlist={toggleWishlist}
            onToggleCompare={toggleCompare}
            onViewDetails={handleViewDetails}
          />

          <VirtualShowroom
            vehicles={VEHICLES}
            onViewVehicle={handleViewDetails}
          />

          <AnalyticsDashboard vehicles={VEHICLES} />

          <InteractiveTools
            vehicles={VEHICLES}
            compareIds={compareIds}
            onToggleCompare={toggleCompare}
            onViewDetails={handleViewDetails}
            onOpenBooking={(v) => openBooking(v)}
          />

          <BrandSections
            vehicles={VEHICLES}
            onOpenBooking={(v) => openBooking(v)}
            onViewVehicle={handleViewDetails}
          />

          <ContactSection vehicles={VEHICLES} onToast={showToast} />
        </main>

        <Footer />

        <FloatingWhatsApp />

        <VehicleDetailModal
          vehicle={activeVehicle}
          isSaved={activeVehicle ? wishlist.includes(activeVehicle.id) : false}
          isCompared={activeVehicle ? compareIds.includes(activeVehicle.id) : false}
          onClose={() => setActiveVehicle(null)}
          onToggleWishlist={toggleWishlist}
          onToggleCompare={toggleCompare}
          onBookTestDrive={(name) => openBooking(name)}
        />

        <BookingModal
          isOpen={bookingState.open}
          initialVehicle={bookingState.vehicle}
          initialNotes={bookingState.notes}
          vehicles={VEHICLES}
          onClose={() => setBookingState({ open: false })}
          onToast={showToast}
        />

        <WishlistDrawer
          isOpen={wishlistOpen}
          vehicles={VEHICLES}
          wishlist={wishlist}
          onClose={() => setWishlistOpen(false)}
          onRemove={toggleWishlist}
          onViewDetails={handleViewDetails}
        />

        {/* Subtle Toast Notification */}
        {toast && (
          <div className="fixed bottom-6 left-1/2 z-[110] -translate-x-1/2 rounded-full border border-white/20 bg-[#111116]/95 px-5 py-2.5 text-xs tracking-wide text-white shadow-2xl backdrop-blur-xl">
            {toast}
          </div>
        )}
      </div>
    </SmoothScroll>
  );
}
