export const MODEL_PRICE_COMPARISON = [
  { model: "Macan", newPriceCr: 1.25, preOwnedCr: 1.12, interest: 88, units: 4 },
  { model: "718 Cayman", newPriceCr: 1.56, preOwnedCr: 1.48, interest: 87, units: 3 },
  { model: "911 Carrera", newPriceCr: 1.99, preOwnedCr: 1.72, interest: 94, units: 5 },
  { model: "Panamera", newPriceCr: 2.32, preOwnedCr: 1.88, interest: 79, units: 2 },
  { model: "Taycan", newPriceCr: 2.45, preOwnedCr: 1.94, interest: 91, units: 3 },
  { model: "Cayenne", newPriceCr: 2.57, preOwnedCr: 2.08, interest: 84, units: 4 },
  { model: "911 Turbo S", newPriceCr: 3.35, preOwnedCr: 2.86, interest: 98, units: 2 },
];

export type TimeRangeKey = "6M" | "1Y" | "3Y" | "5Y";

export const HISTORICAL_PRICE_TRENDS: Record<
  TimeRangeKey,
  Array<{ label: string; carrera: number; turboS: number; taycan: number; cayenne: number }>
> = {
  "6M": [
    { label: "Jul", carrera: 1.92, turboS: 3.22, taycan: 2.36, cayenne: 2.48 },
    { label: "Aug", carrera: 1.94, turboS: 3.25, taycan: 2.38, cayenne: 2.5 },
    { label: "Sep", carrera: 1.95, turboS: 3.27, taycan: 2.4, cayenne: 2.52 },
    { label: "Oct", carrera: 1.96, turboS: 3.3, taycan: 2.41, cayenne: 2.54 },
    { label: "Nov", carrera: 1.98, turboS: 3.32, taycan: 2.43, cayenne: 2.55 },
    { label: "Dec", carrera: 1.99, turboS: 3.35, taycan: 2.45, cayenne: 2.57 },
  ],
  "1Y": [
    { label: "Q1", carrera: 1.86, turboS: 3.12, taycan: 2.28, cayenne: 2.4 },
    { label: "Q2", carrera: 1.9, turboS: 3.2, taycan: 2.34, cayenne: 2.46 },
    { label: "Q3", carrera: 1.95, turboS: 3.27, taycan: 2.4, cayenne: 2.52 },
    { label: "Q4", carrera: 1.99, turboS: 3.35, taycan: 2.45, cayenne: 2.57 },
  ],
  "3Y": [
    { label: "2024 Q1", carrera: 1.72, turboS: 2.95, taycan: 2.15, cayenne: 2.22 },
    { label: "2024 Q3", carrera: 1.8, turboS: 3.04, taycan: 2.21, cayenne: 2.31 },
    { label: "2025 Q1", carrera: 1.86, turboS: 3.14, taycan: 2.29, cayenne: 2.4 },
    { label: "2025 Q3", carrera: 1.91, turboS: 3.21, taycan: 2.35, cayenne: 2.48 },
    { label: "2026 Q2", carrera: 1.96, turboS: 3.29, taycan: 2.41, cayenne: 2.54 },
    { label: "2026 Q4", carrera: 1.99, turboS: 3.35, taycan: 2.45, cayenne: 2.57 },
  ],
  "5Y": [
    { label: "2022", carrera: 1.56, turboS: 2.74, taycan: 1.88, cayenne: 1.98 },
    { label: "2023", carrera: 1.66, turboS: 2.86, taycan: 2.04, cayenne: 2.11 },
    { label: "2024", carrera: 1.78, turboS: 3.02, taycan: 2.2, cayenne: 2.28 },
    { label: "2025", carrera: 1.89, turboS: 3.18, taycan: 2.33, cayenne: 2.44 },
    { label: "2026", carrera: 1.99, turboS: 3.35, taycan: 2.45, cayenne: 2.57 },
  ],
};

export const MONTHLY_PERFORMANCE = [
  { month: "Jul", inquiries: 64, deliveries: 6, viewings: 28 },
  { month: "Aug", inquiries: 78, deliveries: 7, viewings: 35 },
  { month: "Sep", inquiries: 82, deliveries: 8, viewings: 39 },
  { month: "Oct", inquiries: 109, deliveries: 11, viewings: 52 },
  { month: "Nov", inquiries: 124, deliveries: 12, viewings: 61 },
  { month: "Dec", inquiries: 138, deliveries: 14, viewings: 68 },
];

export const MODEL_POPULARITY = [
  { name: "911 Series", share: 36, color: "#d5001c" },
  { name: "Taycan EV", share: 20, color: "#d4d7dd" },
  { name: "Cayenne", share: 18, color: "#8a8f9b" },
  { name: "718 Cayman", share: 11, color: "#5c616d" },
  { name: "Panamera", share: 8, color: "#3d414a" },
  { name: "Macan", share: 7, color: "#272a32" },
];

export const PERFORMANCE_CURVE = [
  { rpm: "2k", hp: 165, torque: 520 },
  { rpm: "3k", hp: 285, torque: 760 },
  { rpm: "4k", hp: 410, torque: 800 },
  { rpm: "5k", hp: 525, torque: 790 },
  { rpm: "6k", hp: 610, torque: 740 },
  { rpm: "6.75k", hp: 640, torque: 680 },
  { rpm: "7.2k", hp: 625, torque: 610 },
];
