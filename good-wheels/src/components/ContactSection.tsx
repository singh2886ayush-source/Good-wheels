"use client";

import React, { useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Vehicle } from "@/data/vehicles";
import { submitEnquiry } from "@/lib/supabase";

export function ContactSection({
  vehicles,
  onToast,
}: {
  vehicles: Vehicle[];
  onToast: (msg: string) => void;
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    vehicleName: vehicles[0].name,
    preferredDate: "",
    preferredTime: "11:00 AM",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await submitEnquiry({
      ...form,
      enquiryType: "contact",
    });
    setSubmitting(false);
    setSubmitted(true);
    onToast("Enquiry received. Saved in local demo log.");
  };

  return (
    <section
      id="contact"
      className="border-t border-white/[0.06] bg-[#07070a] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="mb-12">
          <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#d5001c]">
            Contact & Location
          </p>
          <h2 className="mt-2 font-display text-4xl font-semibold tracking-[-0.03em] text-white md:text-5xl">
            Visit the Sanctuary.
          </h2>
          <p className="mt-2 text-xs text-[#8a8f9b]">
            Placeholder showroom contact details shown below — replace with live
            dealership coordinates before production launch.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Showroom Info + Interactive Map */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="glass-panel rounded-2xl p-5">
                <MapPin className="h-4 w-4 text-[#d5001c]" />
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8a8f9b]">
                  Address (Demo)
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-white">
                  Level 1, Obsidian Promenade, Worli Sea Face, Mumbai 400018
                </p>
              </div>
              <div className="glass-panel rounded-2xl p-5">
                <Clock className="h-4 w-4 text-[#d5001c]" />
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8a8f9b]">
                  Showroom Hours
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-white">
                  Mon – Sun · 10:30 AM – 8:00 PM
                  <br />
                  <span className="text-xs text-[#9ea4b2]">
                    Private evening viewings by appointment
                  </span>
                </p>
              </div>
              <div className="glass-panel rounded-2xl p-5">
                <Phone className="h-4 w-4 text-[#d5001c]" />
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8a8f9b]">
                  Concierge Line
                </p>
                <p className="mt-1.5 text-sm text-white">+91 98200 00000 (Demo)</p>
                <a
                  href="https://wa.me/919820000000?text=Hello%20GOOD%20WHEELS%2C%20I%20would%20like%20to%20enquire%20about%20a%20Porsche."
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#d5001c] hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp Concierge
                </a>
              </div>
              <div className="glass-panel rounded-2xl p-5">
                <Mail className="h-4 w-4 text-[#d5001c]" />
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8a8f9b]">
                  Direct Email
                </p>
                <p className="mt-1.5 text-sm text-white">concierge@goodwheels.example</p>
              </div>
            </div>

            {/* Styled Interactive Dark Map (OpenStreetMap) */}
            <div className="relative h-72 overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b0f]">
              <iframe
                title="GOOD WHEELS Showroom Location Map (Demo — Worli, Mumbai)"
                src="https://www.openstreetmap.org/export/embed.html?bbox=72.805%2C18.995%2C72.828%2C19.018&layer=mapnik&marker=19.007%2C72.816"
                className="h-full w-full border-0 grayscale invert contrast-125 opacity-80"
                loading="lazy"
              />
              <div className="pointer-events-none absolute bottom-4 left-4 rounded-full border border-white/15 bg-black/75 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur-md">
                Worli Sea Face · Mumbai (Demo Pin)
              </div>
            </div>
          </div>

          {/* Enquiry & Appointment Booking Form */}
          <div className="glass-panel rounded-3xl p-6 md:p-8 lg:col-span-6">
            {submitted ? (
              <div className="flex h-full min-h-[380px] flex-col items-center justify-center text-center">
                <CheckCircle2 className="h-12 w-12 text-[#d5001c]" />
                <h3 className="mt-4 font-display text-3xl text-white">
                  Request Confirmed (Demo)
                </h3>
                <p className="mt-3 max-w-sm text-sm font-light text-[#cfd3dc]">
                  Thank you, {form.name}. Your private enquiry for the{" "}
                  <span className="text-white">{form.vehicleName}</span> has been
                  recorded. Connect Supabase in `.env.local` to persist enquiries
                  to a live database.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-7 cursor-pointer rounded-full border border-white/25 px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white hover:border-white"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-display text-2xl font-semibold text-white">
                  Book an Appointment or Enquire
                </h3>
                <p className="text-xs text-[#9ea4b2]">
                  Schedule a private showroom walkthrough or request confirmed
                  quotations.
                </p>

                <div className="grid gap-4 sm:grid-cols-2 pt-2">
                  <label className="block">
                    <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#8a8f9b]">
                      Full Name *
                    </span>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-black/55 px-4 py-2.5 text-sm text-white outline-none focus:border-[#d5001c]"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#8a8f9b]">
                      Phone *
                    </span>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-black/55 px-4 py-2.5 text-sm text-white outline-none focus:border-[#d5001c]"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#8a8f9b]">
                    Email *
                  </span>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@domain.com"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-black/55 px-4 py-2.5 text-sm text-white outline-none focus:border-[#d5001c]"
                  />
                </label>

                <label className="block">
                  <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#8a8f9b]">
                    Preferred Vehicle
                  </span>
                  <select
                    value={form.vehicleName}
                    onChange={(e) =>
                      setForm({ ...form, vehicleName: e.target.value })
                    }
                    className="mt-1.5 w-full cursor-pointer rounded-xl border border-white/12 bg-black/55 px-4 py-2.5 text-sm text-white outline-none focus:border-[#d5001c]"
                  >
                    {vehicles.map((v) => (
                      <option key={v.id} value={v.name} className="bg-[#0b0b0f]">
                        {v.name}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#8a8f9b]">
                      Preferred Date
                    </span>
                    <input
                      type="date"
                      value={form.preferredDate}
                      onChange={(e) =>
                        setForm({ ...form, preferredDate: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-black/55 px-4 py-2.5 text-sm text-white outline-none focus:border-[#d5001c]"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#8a8f9b]">
                      Preferred Time
                    </span>
                    <select
                      value={form.preferredTime}
                      onChange={(e) =>
                        setForm({ ...form, preferredTime: e.target.value })
                      }
                      className="mt-1.5 w-full cursor-pointer rounded-xl border border-white/12 bg-black/55 px-4 py-2.5 text-sm text-white outline-none focus:border-[#d5001c]"
                    >
                      {["11:00 AM", "2:00 PM", "4:30 PM", "6:30 PM (Private Evening)"].map(
                        (slot) => (
                          <option key={slot} value={slot} className="bg-[#0b0b0f]">
                            {slot}
                          </option>
                        )
                      )}
                    </select>
                  </label>
                </div>

                <label className="block">
                  <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#8a8f9b]">
                    Notes / Trade-in Details
                  </span>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Share build preferences, trade-in vehicle, or questions..."
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-black/55 px-4 py-2.5 text-sm text-white outline-none focus:border-[#d5001c]"
                  />
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-2 w-full cursor-pointer rounded-full bg-[#d5001c] py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-[#ff1e38] disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : "Confirm Private Appointment"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
