"use client";

import React, { useMemo, useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import {
  ArrowLeftRight,
  Calculator,
  Compass,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { QUIZ_QUESTIONS } from "@/data/content";
import type { Vehicle } from "@/data/vehicles";
import { calculateEMI, formatINR } from "@/lib/format";

interface InteractiveToolsProps {
  vehicles: Vehicle[];
  compareIds: string[];
  onToggleCompare: (id: string) => void;
  onViewDetails: (vehicle: Vehicle) => void;
  onOpenBooking: (vehicleName?: string) => void;
}

export function InteractiveTools({
  vehicles,
  compareIds,
  onToggleCompare,
  onViewDetails,
  onOpenBooking,
}: InteractiveToolsProps) {
  const [activeTool, setActiveTool] = useState<"compare" | "finder" | "emi">(
    "compare"
  );

  // Model Finder Quiz State
  const [quizStep, setQuizStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  // EMI Calculator State
  const [emiVehicleId, setEmiVehicleId] = useState(vehicles[0].id);
  const [downPaymentPct, setDownPaymentPct] = useState(25);
  const [interestRate, setInterestRate] = useState(8.75);
  const [tenureYears, setTenureYears] = useState(5);

  const selectedCompare = useMemo(
    () =>
      compareIds
        .map((id) => vehicles.find((v) => v.id === id))
        .filter((v): v is Vehicle => Boolean(v)),
    [compareIds, vehicles]
  );

  const quizComplete = quizStep >= QUIZ_QUESTIONS.length;
  const recommended = useMemo(() => {
    const scores: Record<string, number> = {};
    vehicles.forEach((v) => {
      scores[v.id] = 0;
    });
    QUIZ_QUESTIONS.forEach((q) => {
      const choiceId = answers[q.id];
      const opt = q.options.find((o) => o.id === choiceId);
      if (opt) {
        Object.entries(opt.weights).forEach(([vid, w]) => {
          scores[vid] = (scores[vid] || 0) + w;
        });
      }
    });
    const ranked = vehicles
      .map((v) => ({ vehicle: v, score: scores[v.id] || 0 }))
      .sort((a, b) => b.score - a.score);
    const maxScore = Math.max(1, ranked[0]?.score || 1);
    return ranked.slice(0, 3).map((r) => ({
      ...r,
      matchPct: Math.min(99, Math.max(68, Math.round((r.score / maxScore) * 97))),
    }));
  }, [answers, vehicles]);

  const emiVehicle = vehicles.find((v) => v.id === emiVehicleId) || vehicles[0];
  const downPayment = (emiVehicle.priceINR * downPaymentPct) / 100;
  const principal = emiVehicle.priceINR - downPayment;
  const emiResult = useMemo(
    () => calculateEMI(principal, interestRate, tenureYears * 12),
    [principal, interestRate, tenureYears]
  );

  return (
    <section
      id="tools"
      className="border-t border-white/[0.06] bg-[#050506] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-[#d5001c]">
              Precision Suite
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-[-0.03em] text-white md:text-5xl">
              Compare, Discover & Finance.
            </h2>
          </div>

          <div className="inline-flex rounded-full border border-white/12 bg-black/50 p-1">
            {[
              { id: "compare" as const, label: "Compare Cars", icon: ArrowLeftRight },
              { id: "finder" as const, label: "Model Finder", icon: Compass },
              { id: "emi" as const, label: "EMI Calculator", icon: Calculator },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTool(tab.id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition ${
                  activeTool === tab.id
                    ? "bg-[#f2f4f7] text-[#050506]"
                    : "text-[#9ea4b2] hover:text-white"
                }`}
              >
                <tab.icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* TOOL 1: COMPARE CARS */}
        {activeTool === "compare" && (
          <div className="glass-panel rounded-3xl p-6 md:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl text-white">
                  Side-by-Side Specification Matrix
                </h3>
                <p className="mt-1 text-xs text-[#9ea4b2]">
                  Select 2 or 3 Porsche models below (or toggle directly from the
                  Collection cards).
                </p>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#d5001c]">
                {selectedCompare.length} / 3 Selected
              </span>
            </div>

            {/* Quick selector pills */}
            <div className="mb-8 flex flex-wrap gap-2">
              {vehicles.map((v) => {
                const active = compareIds.includes(v.id);
                return (
                  <button
                    key={v.id}
                    onClick={() => onToggleCompare(v.id)}
                    className={`cursor-pointer rounded-full px-4 py-1.5 text-[11px] transition ${
                      active
                        ? "bg-[#d5001c] text-white"
                        : "border border-white/15 bg-white/[0.03] text-[#b4b9c4] hover:border-white/35"
                    }`}
                  >
                    {v.name.replace("Porsche ", "")}
                  </button>
                );
              })}
            </div>

            {selectedCompare.length === 0 ? (
              <p className="py-12 text-center text-sm text-[#8a8f9b]">
                Choose up to three models above to compare side by side.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="w-44 pb-5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#8a8f9b]">
                        Specification
                      </th>
                      {selectedCompare.map((v) => (
                        <th key={v.id} className="px-4 pb-5 align-top">
                          <div className="relative overflow-hidden rounded-xl border border-white/10">
                            <img
                              src={v.image}
                              alt={v.name}
                              className="h-28 w-full object-cover"
                            />
                            <button
                              onClick={() => onToggleCompare(v.id)}
                              className="absolute right-2 top-2 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-black/70 text-white hover:bg-[#d5001c]"
                              aria-label={`Remove ${v.name}`}
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="mt-3 font-display text-lg font-medium text-white">
                            {v.name}
                          </p>
                          <p className="font-mono text-xs text-[#d5001c]">
                            {formatINR(v.priceINR, true)}
                          </p>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-sm">
                    {[
                      { label: "Year / Condition", fn: (v: Vehicle) => `${v.year} · ${v.condition}` },
                      { label: "Engine / Powertrain", fn: (v: Vehicle) => v.engine },
                      { label: "Max Power", fn: (v: Vehicle) => `${v.powerHP} HP` },
                      { label: "Peak Torque", fn: (v: Vehicle) => `${v.torqueNm} Nm` },
                      { label: "0–100 km/h", fn: (v: Vehicle) => `${v.zeroToHundred} s` },
                      { label: "Top Speed", fn: (v: Vehicle) => `${v.topSpeedKmh} km/h` },
                      { label: "Transmission", fn: (v: Vehicle) => v.transmission },
                      { label: "Drivetrain", fn: (v: Vehicle) => v.drivetrain },
                      { label: "Kerb Weight", fn: (v: Vehicle) => `${v.weightKg.toLocaleString("en-IN")} kg` },
                      { label: "Mileage", fn: (v: Vehicle) => `${v.mileageKm.toLocaleString("en-IN")} km` },
                    ].map((row) => (
                      <tr key={row.label} className="hover:bg-white/[0.02]">
                        <td className="py-3.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8a8f9b]">
                          {row.label}
                        </td>
                        {selectedCompare.map((v) => (
                          <td key={v.id} className="px-4 py-3.5 text-[#e6e8ed]">
                            {row.fn(v)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TOOL 2: PORSCHE MODEL FINDER QUIZ */}
        {activeTool === "finder" && (
          <div className="glass-panel rounded-3xl p-6 md:p-10">
            {!quizComplete ? (
              <div className="mx-auto max-w-3xl">
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#d5001c]">
                    Question {quizStep + 1} of {QUIZ_QUESTIONS.length}
                  </span>
                  <div className="flex gap-1.5">
                    {QUIZ_QUESTIONS.map((q, i) => (
                      <span
                        key={q.id}
                        className={`h-1 w-10 rounded-full transition ${
                          i <= quizStep ? "bg-[#d5001c]" : "bg-white/15"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <h3 className="font-display text-3xl font-semibold tracking-tight text-white md:text-4xl">
                  {QUIZ_QUESTIONS[quizStep].question}
                </h3>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {QUIZ_QUESTIONS[quizStep].options.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => {
                        setAnswers((prev) => ({
                          ...prev,
                          [QUIZ_QUESTIONS[quizStep].id]: opt.id,
                        }));
                        setQuizStep((s) => s + 1);
                      }}
                      className="cursor-pointer rounded-2xl border border-white/12 bg-white/[0.025] p-6 text-left transition hover:border-[#d5001c] hover:bg-white/[0.06]"
                    >
                      <p className="font-display text-lg font-medium text-white">
                        {opt.label}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#9ea4b2]">
                        {opt.sublabel}
                      </p>
                    </button>
                  ))}
                </div>

                {quizStep > 0 && (
                  <button
                    onClick={() => setQuizStep((s) => Math.max(0, s - 1))}
                    className="mt-6 cursor-pointer text-xs uppercase tracking-[0.2em] text-[#9ea4b2] hover:text-white"
                  >
                    ← Back
                  </button>
                )}
              </div>
            ) : (
              <div>
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.26em] text-[#d5001c]">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Curated Recommendation</span>
                    </p>
                    <h3 className="mt-1 font-display text-3xl text-white">
                      Your Ideal Porsche Matches
                    </h3>
                  </div>
                  <button
                    onClick={() => {
                      setQuizStep(0);
                      setAnswers({});
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-[#cfd3dc] hover:border-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Retake Quiz
                  </button>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                  {recommended.map(({ vehicle, matchPct }, i) => (
                    <div
                      key={vehicle.id}
                      className={`overflow-hidden rounded-2xl border bg-[#0b0b0f] ${
                        i === 0 ? "border-[#d5001c]" : "border-white/10"
                      }`}
                    >
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <img
                          src={vehicle.image}
                          alt={vehicle.name}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute left-3 top-3 rounded-full bg-[#d5001c] px-3 py-1 font-mono text-[10px] font-semibold text-white">
                          {matchPct}% Match
                        </span>
                      </div>
                      <div className="p-5">
                        <h4 className="font-display text-xl font-medium text-white">
                          {vehicle.name}
                        </h4>
                        <p className="mt-1 font-mono text-xs text-[#9ea4b2]">
                          {formatINR(vehicle.priceINR, true)} · {vehicle.powerHP} HP
                        </p>
                        <p className="mt-3 text-xs leading-relaxed text-[#cfd3dc]">
                          {vehicle.tagline}
                        </p>
                        <div className="mt-5 flex gap-2">
                          <button
                            onClick={() => onViewDetails(vehicle)}
                            className="flex-1 cursor-pointer rounded-full border border-white/20 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white hover:border-white"
                          >
                            Details
                          </button>
                          <button
                            onClick={() => onOpenBooking(vehicle.name)}
                            className="flex-1 cursor-pointer rounded-full bg-[#f2f4f7] py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#050506] hover:bg-[#d5001c] hover:text-white"
                          >
                            Book Drive
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TOOL 3: EMI CALCULATOR */}
        {activeTool === "emi" && (
          <div className="glass-panel rounded-3xl p-6 md:p-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="space-y-6 lg:col-span-6">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    Tailored Monthly Finance Estimator
                  </h3>
                  <p className="mt-1 text-xs text-[#9ea4b2]">
                    Indicative calculation only — final interest rates and terms
                    require lender confirmation.
                  </p>
                </div>

                <label className="block">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8a8f9b]">
                    Vehicle
                  </span>
                  <select
                    value={emiVehicleId}
                    onChange={(e) => setEmiVehicleId(e.target.value)}
                    className="mt-2 w-full cursor-pointer rounded-xl border border-white/15 bg-black/60 px-4 py-3 text-sm text-white outline-none focus:border-[#d5001c]"
                  >
                    {vehicles.map((v) => (
                      <option key={v.id} value={v.id} className="bg-[#0b0b0f]">
                        {v.name} — {formatINR(v.priceINR, true)}
                      </option>
                    ))}
                  </select>
                </label>

                <div>
                  <div className="flex justify-between text-xs">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8a8f9b]">
                      Down Payment ({downPaymentPct}%)
                    </span>
                    <span className="font-mono text-white">
                      {formatINR(downPayment, true)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={60}
                    step={5}
                    value={downPaymentPct}
                    onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                    className="gw-slider mt-3"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8a8f9b]">
                      Interest Rate (p.a.)
                    </span>
                    <span className="font-mono text-white">{interestRate.toFixed(2)}%</span>
                  </div>
                  <input
                    type="range"
                    min={7.0}
                    max={14.0}
                    step={0.25}
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="gw-slider mt-3"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8a8f9b]">
                      Loan Tenure
                    </span>
                    <span className="font-mono text-white">
                      {tenureYears} Years ({tenureYears * 12} mo)
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={7}
                    step={1}
                    value={tenureYears}
                    onChange={(e) => setTenureYears(Number(e.target.value))}
                    className="gw-slider mt-3"
                  />
                </div>
              </div>

              <div className="flex flex-col items-center rounded-2xl border border-white/10 bg-black/40 p-6 lg:col-span-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#8a8f9b]">
                  Estimated Monthly EMI
                </p>
                <p className="mt-2 font-display text-4xl font-semibold text-white md:text-5xl">
                  {formatINR(emiResult.emi)}
                </p>

                <div className="mt-4 h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: "Loan Principal", value: Math.round(principal) },
                          {
                            name: "Total Interest",
                            value: Math.round(emiResult.totalInterest),
                          },
                        ]}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={58}
                        outerRadius={82}
                        paddingAngle={4}
                        stroke="none"
                      >
                        <Cell fill="#e6e8ed" />
                        <Cell fill="#d5001c" />
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          background: "rgba(10,10,14,0.95)",
                          border: "1px solid rgba(255,255,255,0.14)",
                          borderRadius: "10px",
                          fontSize: "11px",
                        }}
                        formatter={(val) => [formatINR(Number(val)), ""]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-2 grid w-full grid-cols-3 gap-3 border-t border-white/10 pt-4 text-center">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#8a8f9b]">
                      Principal
                    </p>
                    <p className="mt-1 font-display text-sm font-medium text-white">
                      {formatINR(principal, true)}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#d5001c]">
                      Interest
                    </p>
                    <p className="mt-1 font-display text-sm font-medium text-white">
                      {formatINR(emiResult.totalInterest, true)}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#8a8f9b]">
                      Total Payable
                    </p>
                    <p className="mt-1 font-display text-sm font-medium text-white">
                      {formatINR(emiResult.totalPayment, true)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
