"use client";

import React, { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Activity, BarChart3, Info, TrendingUp } from "lucide-react";
import {
  HISTORICAL_PRICE_TRENDS,
  MODEL_POPULARITY,
  MODEL_PRICE_COMPARISON,
  MONTHLY_PERFORMANCE,
  type TimeRangeKey,
} from "@/data/analytics";
import type { Vehicle } from "@/data/vehicles";
import { calculateOwnershipCost, formatINR } from "@/lib/format";

const TOOLTIP_STYLE = {
  background: "rgba(10,10,14,0.95)",
  border: "1px solid rgba(255,255,255,0.14)",
  borderRadius: "12px",
  fontSize: "11px",
  color: "#f2f4f7",
};

export function AnalyticsDashboard({
  vehicles,
}: {
  vehicles: Vehicle[];
}) {
  const [timeRange, setTimeRange] = useState<TimeRangeKey>("1Y");
  const [ownershipVehicleId, setOwnershipVehicleId] = useState(vehicles[0].id);
  const [ownershipYears, setOwnershipYears] = useState(5);
  const [annualKm, setAnnualKm] = useState(8000);

  const avgPrice = useMemo(
    () => vehicles.reduce((acc, v) => acc + v.priceINR, 0) / vehicles.length,
    [vehicles]
  );
  const totalUnits = useMemo(
    () => MODEL_PRICE_COMPARISON.reduce((acc, m) => acc + m.units, 0),
    []
  );
  const recentlyAdded = useMemo(
    () => vehicles.filter((v) => v.addedDaysAgo <= 5).length,
    [vehicles]
  );

  const selectedVehicle =
    vehicles.find((v) => v.id === ownershipVehicleId) || vehicles[0];

  const ownership = useMemo(
    () =>
      calculateOwnershipCost({
        vehiclePrice: selectedVehicle.priceINR,
        years: ownershipYears,
        annualKm,
        isElectric: selectedVehicle.fuel === "Electric",
      }),
    [selectedVehicle, ownershipYears, annualKm]
  );

  const trendData = HISTORICAL_PRICE_TRENDS[timeRange];

  return (
    <section
      id="analytics"
      className="border-t border-white/[0.06] bg-[#07070a] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        {/* Header + Demo Data Disclosure */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-[#d5001c]">
              <Activity className="h-3.5 w-3.5" />
              <span>Showroom Intelligence · Demo Data</span>
            </div>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-[-0.03em] text-white md:text-5xl">
              Analytics & Price Intelligence.
            </h2>
            <p className="mt-3 max-w-2xl text-sm font-light text-[#a8adb9]">
              Compare New vs Pre-Owned market positioning, historical pricing
              trajectories, model demand share, and multi-year ownership costs.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[11px] text-[#cfd3dc] lg:self-auto">
            <Info className="h-3.5 w-3.5 shrink-0 text-[#d5001c]" />
            <span>Illustrative demo metrics — not live dealership quotations</span>
          </div>
        </div>

        {/* KPI Strip */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Available Inventory",
              value: `${totalUnits} Units`,
              delta: `${vehicles.length} distinct model lines`,
            },
            {
              label: "Average Vehicle Price",
              value: formatINR(avgPrice, true),
              delta: "Estimated ex-showroom",
            },
            {
              label: "Recently Added (≤5d)",
              value: `${recentlyAdded} Vehicles`,
              delta: "Fresh gallery arrivals",
            },
            {
              label: "Monthly Enquiries",
              value: "138",
              delta: "+11.3% vs prior month (demo)",
            },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="glass-panel rounded-2xl p-6 transition hover:border-white/25"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8a8f9b]">
                {kpi.label}
              </p>
              <p className="mt-3 font-display text-3xl font-semibold tracking-tight text-white">
                {kpi.value}
              </p>
              <p className="mt-2 text-xs text-[#9ea4b2]">{kpi.delta}</p>
            </div>
          ))}
        </div>

        {/* Primary Charts Row */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Historical Price Trends with Selectable Time Period */}
          <div className="glass-panel rounded-3xl p-6 lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.24em] text-[#9ea4b2]">
                  <TrendingUp className="h-3.5 w-3.5 text-[#d5001c]" />
                  <span>Historical Price Trends (₹ Cr · Demo)</span>
                </p>
                <h3 className="mt-1 font-display text-xl text-white">
                  Flagship Model Appreciation & Market Index
                </h3>
              </div>
              <div className="flex rounded-full border border-white/12 bg-black/45 p-1">
                {(["6M", "1Y", "3Y", "5Y"] as TimeRangeKey[]).map((key) => (
                  <button
                    key={key}
                    onClick={() => setTimeRange(key)}
                    className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[10px] tracking-[0.14em] transition ${
                      timeRange === key
                        ? "bg-[#d5001c] text-white"
                        : "text-[#9ea4b2] hover:text-white"
                    }`}
                  >
                    {key}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="label" stroke="#7c828f" tick={{ fontSize: 11 }} />
                  <YAxis
                    stroke="#7c828f"
                    tick={{ fontSize: 11 }}
                    tickFormatter={(v) => `₹${v}`}
                    domain={["auto", "auto"]}
                  />
                  <Tooltip
                    contentStyle={TOOLTIP_STYLE}
                    formatter={(val) => [`₹${Number(val).toFixed(2)} Cr`, ""]}
                  />
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                  <Line
                    type="monotone"
                    dataKey="turboS"
                    name="911 Turbo S"
                    stroke="#d5001c"
                    strokeWidth={2.4}
                    dot={{ r: 3 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="cayenne"
                    name="Cayenne"
                    stroke="#e6e8ed"
                    strokeWidth={1.8}
                    dot={{ r: 2.5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="taycan"
                    name="Taycan"
                    stroke="#8f96a4"
                    strokeWidth={1.8}
                    dot={{ r: 2.5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="carrera"
                    name="911 Carrera"
                    stroke="#565c69"
                    strokeWidth={1.8}
                    dot={{ r: 2.5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Model Popularity Donut */}
          <div className="glass-panel flex flex-col rounded-3xl p-6 lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#9ea4b2]">
              Customer Interest Share (Demo)
            </p>
            <h3 className="mt-1 font-display text-xl text-white">
              Model Popularity Breakdown
            </h3>
            <div className="mt-4 grid flex-1 items-center gap-4 sm:grid-cols-2">
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={MODEL_POPULARITY}
                      dataKey="share"
                      nameKey="name"
                      innerRadius={52}
                      outerRadius={82}
                      paddingAngle={3}
                      stroke="none"
                    >
                      {MODEL_POPULARITY.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={TOOLTIP_STYLE}
                      formatter={(val) => [`${val}% share`, ""]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2.5">
                {MODEL_POPULARITY.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-[#cfd3dc]">{item.name}</span>
                    </div>
                    <span className="font-mono text-white">{item.share}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Second Charts Row: New vs Pre-Owned + Monthly Showroom Performance */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="glass-panel rounded-3xl p-6">
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.24em] text-[#9ea4b2]">
              <BarChart3 className="h-3.5 w-3.5 text-[#d5001c]" />
              <span>Model Price Comparison · New vs Pre-Owned (₹ Cr)</span>
            </p>
            <h3 className="mt-1 mb-5 font-display text-xl text-white">
              Indicative Value Across the Lineup
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MODEL_PRICE_COMPARISON}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="model" stroke="#7c828f" tick={{ fontSize: 10 }} />
                  <YAxis stroke="#7c828f" tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${v}`} />
                  <Tooltip
                    contentStyle={TOOLTIP_STYLE}
                    formatter={(val) => [`₹${Number(val).toFixed(2)} Cr`, ""]}
                  />
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                  <Bar dataKey="newPriceCr" name="New (Est.)" fill="#d5001c" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="preOwnedCr" name="Pre-Owned (Est.)" fill="#b4b9c4" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#9ea4b2]">
              Monthly Showroom Performance (Demo)
            </p>
            <h3 className="mt-1 mb-5 font-display text-xl text-white">
              Enquiries, Private Viewings & Deliveries
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MONTHLY_PERFORMANCE}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="month" stroke="#7c828f" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#7c828f" tick={{ fontSize: 11 }} />
                  <Tooltip contentStyle={TOOLTIP_STYLE} />
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                  <Bar dataKey="inquiries" name="Enquiries" fill="#3a3f4b" radius={[5, 5, 0, 0]} />
                  <Bar dataKey="viewings" name="Viewings" fill="#d4d7dd" radius={[5, 5, 0, 0]} />
                  <Bar dataKey="deliveries" name="Deliveries" fill="#d5001c" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Estimated Ownership Cost Calculator */}
        <div className="glass-panel mt-6 rounded-3xl p-6 md:p-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#d5001c]">
                Ownership Intelligence
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white md:text-3xl">
                Estimated Ownership Cost Calculator
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#9ea4b2]">
                Model estimated taxes, insurance, scheduled maintenance, energy/fuel,
                and indicative depreciation. Clearly illustrative — confirm exact
                quotations with your Good Wheels advisor.
              </p>

              <div className="mt-6 space-y-5">
                <label className="block">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8a8f9b]">
                    Select Model
                  </span>
                  <select
                    value={ownershipVehicleId}
                    onChange={(e) => setOwnershipVehicleId(e.target.value)}
                    className="mt-2 w-full cursor-pointer rounded-xl border border-white/15 bg-black/60 px-4 py-2.5 text-sm text-white outline-none focus:border-[#d5001c]"
                  >
                    {vehicles.map((v) => (
                      <option key={v.id} value={v.id} className="bg-[#0b0b0f]">
                        {v.name} ({formatINR(v.priceINR, true)})
                      </option>
                    ))}
                  </select>
                </label>

                <div>
                  <div className="flex justify-between text-xs">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8a8f9b]">
                      Ownership Duration
                    </span>
                    <span className="font-mono text-white">{ownershipYears} Years</span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={8}
                    value={ownershipYears}
                    onChange={(e) => setOwnershipYears(Number(e.target.value))}
                    className="gw-slider mt-3"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8a8f9b]">
                      Annual Distance
                    </span>
                    <span className="font-mono text-white">
                      {annualKm.toLocaleString("en-IN")} km/yr
                    </span>
                  </div>
                  <input
                    type="range"
                    min={3000}
                    max={25000}
                    step={1000}
                    value={annualKm}
                    onChange={(e) => setAnnualKm(Number(e.target.value))}
                    className="gw-slider mt-3"
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {[
                { label: "Est. Road Tax & Reg.", value: ownership.roadTaxEstimate },
                { label: `Insurance (${ownershipYears} yrs)`, value: ownership.totalInsurance },
                { label: `Maintenance (${ownershipYears} yrs)`, value: ownership.totalService },
                {
                  label: selectedVehicle.fuel === "Electric" ? "Charging Energy" : "Fuel Expenditure",
                  value: ownership.totalEnergy,
                },
                { label: "Indicative Depreciation", value: ownership.depreciation },
                { label: "Avg Monthly Running", value: ownership.monthlyEffective },
              ].map((row) => (
                <div
                  key={row.label}
                  className="rounded-2xl border border-white/[0.08] bg-black/35 p-4"
                >
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#8a8f9b]">
                    {row.label}
                  </p>
                  <p className="mt-1.5 font-display text-xl font-medium text-white">
                    {formatINR(row.value, true)}
                  </p>
                </div>
              ))}
              <div className="rounded-2xl border border-[#d5001c]/40 bg-[#d5001c]/[0.08] p-5 sm:col-span-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#f2f4f7]">
                    Estimated {ownershipYears}-Year Total Cost of Ownership
                  </span>
                  <span className="font-display text-3xl font-semibold text-white">
                    {formatINR(ownership.totalCostOfOwnership, true)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#cfd3dc]">
                  Out-of-pocket taxes, service, insurance & energy:{" "}
                  {formatINR(ownership.totalOutOfPocket, true)} (excluding depreciation).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
