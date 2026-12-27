"use client";

import React, { useState } from "react";
import {
  ArrowLeftRight,
  CheckCircle2,
  Heart,
  MessageCircle,
  Trash2,
  X,
} from "lucide-react";
import type { Vehicle } from "@/data/vehicles";
import { formatINR } from "@/lib/format";
import { submitEnquiry } from "@/lib/supabase";

export function VehicleDetailModal({
  vehicle,
  isSaved,
  isCompared,
  onClose,
  onToggleWishlist,
  onToggleCompare,
  onBookTestDrive,
}: {
  vehicle: Vehicle | null;
  isSaved: boolean;
  isCompared: boolean;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onBookTestDrive: (vehicleName: string) => void;
}) {
  if (!vehicle) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="glass-panel-strong relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white hover:bg-[#d5001c]"
          aria-label="Close details"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-[16/8] w-full overflow-hidden rounded-t-3xl">
          <img
            src={vehicle.image}
            alt={vehicle.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f] via-transparent to-transparent" />
          <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#d5001c]">
                {vehicle.year} · {vehicle.condition} · {vehicle.availability}
              </p>
              <h3 className="mt-1 font-display text-3xl font-semibold text-white md:text-4xl">
                {vehicle.name}
              </h3>
            </div>
            <p className="font-display text-3xl font-semibold text-white">
              {formatINR(vehicle.priceINR, true)}
            </p>
          </div>
        </div>

        <div className="p-6 md:p-8">
          <p className="text-sm font-light leading-relaxed text-[#cfd3dc]">
            {vehicle.description}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-black/35 p-5 sm:grid-cols-4">
            {[
              { label: "Power", value: `${vehicle.powerHP} HP` },
              { label: "Torque", value: `${vehicle.torqueNm} Nm` },
              { label: "0–100 km/h", value: `${vehicle.zeroToHundred} s` },
              { label: "Top Speed", value: `${vehicle.topSpeedKmh} km/h` },
              { label: "Engine", value: vehicle.engine },
              { label: "Transmission", value: vehicle.transmission },
              { label: "Drivetrain", value: vehicle.drivetrain },
              { label: "Colour", value: vehicle.colorName },
            ].map((spec) => (
              <div key={spec.label}>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#8a8f9b]">
                  {spec.label}
                </span>
                <p className="mt-1 text-sm font-medium text-white">{spec.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8a8f9b]">
              Key Specification Highlights
            </p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {vehicle.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-xs text-[#e2e5eb]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#d5001c]" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
            <button
              onClick={() => {
                onClose();
                onBookTestDrive(vehicle.name);
              }}
              className="flex-1 cursor-pointer rounded-full bg-[#d5001c] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#ff1e38]"
            >
              Book a Test Drive
            </button>
            <button
              onClick={() => onToggleWishlist(vehicle.id)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-5 py-3 text-[11px] font-medium uppercase tracking-[0.18em] transition ${
                isSaved
                  ? "border-[#d5001c] bg-[#d5001c]/20 text-white"
                  : "border-white/20 text-[#cfd3dc] hover:border-white"
              }`}
            >
              <Heart className="h-4 w-4" fill={isSaved ? "currentColor" : "none"} />
              {isSaved ? "Saved" : "Save"}
            </button>
            <button
              onClick={() => onToggleCompare(vehicle.id)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-5 py-3 text-[11px] font-medium uppercase tracking-[0.18em] transition ${
                isCompared
                  ? "border-white bg-white text-[#050506]"
                  : "border-white/20 text-[#cfd3dc] hover:border-white"
              }`}
            >
              <ArrowLeftRight className="h-4 w-4" />
              {isCompared ? "In Compare" : "Compare"}
            </button>
          </div>
          <p className="mt-3 text-[11px] text-[#7c828f]">
            {formatINR(vehicle.priceINR)} indicative estimate. Contact GOOD WHEELS
            for confirmed dealership quotations.
          </p>
        </div>
      </div>
    </div>
  );
}

export function BookingModal({
  isOpen,
  initialVehicle,
  initialNotes,
  vehicles,
  onClose,
  onToast,
}: {
  isOpen: boolean;
  initialVehicle?: string;
  initialNotes?: string;
  vehicles: Vehicle[];
  onClose: () => void;
  onToast: (msg: string) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("4:30 PM");
  const [vehicleName, setVehicleName] = useState(
    initialVehicle || vehicles[0].name
  );
  const [notes, setNotes] = useState(initialNotes || "");
  const [done, setDone] = useState(false);

  React.useEffect(() => {
    if (isOpen) {
      setVehicleName(initialVehicle || vehicles[0].name);
      setNotes(initialNotes || "");
      setDone(false);
    }
  }, [isOpen, initialVehicle, initialNotes, vehicles]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitEnquiry({
      name,
      email,
      phone,
      vehicleName,
      preferredDate: date,
      preferredTime: time,
      notes,
      enquiryType: initialNotes ? "configurator" : "test_drive",
    });
    setDone(true);
    onToast("Private viewing request logged (demo mode).");
  };

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="glass-panel-strong relative w-full max-w-lg rounded-3xl p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-5 top-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white hover:bg-[#d5001c]"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        {done ? (
          <div className="py-10 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#d5001c]" />
            <h3 className="mt-4 font-display text-3xl text-white">
              Reserved (Demo)
            </h3>
            <p className="mt-2 text-sm font-light text-[#cfd3dc]">
              We&apos;ve logged your private viewing request for{" "}
              <span className="text-white">{vehicleName}</span>.
            </p>
            <button
              onClick={onClose}
              className="mt-6 cursor-pointer rounded-full bg-[#f2f4f7] px-7 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#050506]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#d5001c]">
              Private Concierge
            </p>
            <h3 className="font-display text-3xl font-semibold text-white">
              Book a Private Viewing
            </h3>
            <label className="block">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#8a8f9b]">
                Vehicle
              </span>
              <select
                value={vehicleName}
                onChange={(e) => setVehicleName(e.target.value)}
                className="mt-1 w-full rounded-xl border border-white/15 bg-black/60 px-4 py-2.5 text-sm text-white outline-none focus:border-[#d5001c]"
              >
                {vehicles.map((v) => (
                  <option key={v.id} value={v.name} className="bg-[#0b0b0f]">
                    {v.name}
                  </option>
                ))}
              </select>
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                required
                placeholder="Full name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-xl border border-white/15 bg-black/60 px-4 py-2.5 text-sm text-white outline-none focus:border-[#d5001c]"
              />
              <input
                required
                type="tel"
                placeholder="Phone *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="rounded-xl border border-white/15 bg-black/60 px-4 py-2.5 text-sm text-white outline-none focus:border-[#d5001c]"
              />
            </div>
            <input
              required
              type="email"
              placeholder="Email address *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-black/60 px-4 py-2.5 text-sm text-white outline-none focus:border-[#d5001c]"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="rounded-xl border border-white/15 bg-black/60 px-4 py-2.5 text-sm text-white outline-none focus:border-[#d5001c]"
              />
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="rounded-xl border border-white/15 bg-black/60 px-4 py-2.5 text-sm text-white outline-none focus:border-[#d5001c]"
              >
                {["11:00 AM", "2:00 PM", "4:30 PM", "6:30 PM"].map((t) => (
                  <option key={t} value={t} className="bg-[#0b0b0f]">
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <textarea
              rows={2}
              placeholder="Configuration notes or questions..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-black/60 px-4 py-2.5 text-sm text-white outline-none focus:border-[#d5001c]"
            />
            <button
              type="submit"
              className="w-full cursor-pointer rounded-full bg-[#d5001c] py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white hover:bg-[#ff1e38]"
            >
              Confirm Viewing Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function WishlistDrawer({
  isOpen,
  vehicles,
  wishlist,
  onClose,
  onRemove,
  onViewDetails,
}: {
  isOpen: boolean;
  vehicles: Vehicle[];
  wishlist: string[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onViewDetails: (vehicle: Vehicle) => void;
}) {
  if (!isOpen) return null;
  const saved = vehicles.filter((v) => wishlist.includes(v.id));

  return (
    <div
      className="fixed inset-0 z-[95] flex justify-end bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass-panel-strong flex h-full w-full max-w-md flex-col p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#d5001c]">
              Personal Garage
            </p>
            <h3 className="font-display text-2xl text-white">Saved Wishlist</h3>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white hover:bg-[#d5001c]"
            aria-label="Close wishlist"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {saved.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <Heart className="h-10 w-10 text-[#4a4f5c]" strokeWidth={1.3} />
            <p className="mt-4 font-display text-lg text-white">
              Your garage is empty
            </p>
            <p className="mt-1 text-xs text-[#8a8f9b]">
              Tap the heart icon on any Porsche to save it here.
            </p>
          </div>
        ) : (
          <div className="mt-5 flex-1 space-y-4 overflow-y-auto">
            {saved.map((v) => (
              <div
                key={v.id}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/35 p-3"
              >
                <img
                  src={v.image}
                  alt={v.name}
                  className="h-16 w-24 cursor-pointer rounded-xl object-cover"
                  onClick={() => {
                    onClose();
                    onViewDetails(v);
                  }}
                />
                <div className="min-w-0 flex-1">
                  <button
                    onClick={() => {
                      onClose();
                      onViewDetails(v);
                    }}
                    className="cursor-pointer truncate text-left font-display text-sm font-medium text-white hover:text-[#d5001c]"
                  >
                    {v.name}
                  </button>
                  <p className="font-mono text-xs text-[#9ea4b2]">
                    {formatINR(v.priceINR, true)}
                  </p>
                </div>
                <button
                  onClick={() => onRemove(v.id)}
                  className="cursor-pointer rounded-full p-2 text-[#8a8f9b] hover:text-[#d5001c]"
                  aria-label={`Remove ${v.name}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/919820000000?text=Hello%20GOOD%20WHEELS%2C%20I%20would%20like%20to%20schedule%20a%20private%20Porsche%20viewing."
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0e0e13]/92 px-4 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-white shadow-[0_12px_36px_rgba(0,0,0,0.65)] backdrop-blur-xl transition hover:border-[#d5001c] hover:bg-[#d5001c]"
      aria-label="WhatsApp Enquiry"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}
