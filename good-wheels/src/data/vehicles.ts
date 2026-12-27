export type FuelType = "Petrol" | "Electric" | "Hybrid";
export type TransmissionType = "PDK Automatic" | "Manual" | "Single-Speed EV";
export type ConditionType = "New" | "Pre-Owned";
export type AvailabilityType = "In Showroom" | "Reserved" | "On Order";

export interface Vehicle {
  id: string;
  slug: string;
  name: string;
  modelFamily: string;
  variant: string;
  bodyStyle: "Coupe" | "SUV" | "Sedan";
  year: number;
  priceINR: number;
  condition: ConditionType;
  mileageKm: number;
  fuel: FuelType;
  transmission: TransmissionType;
  availability: AvailabilityType;
  image: string;
  colorName: string;
  colorHex: string;
  powerHP: number;
  torqueNm: number;
  zeroToHundred: number;
  topSpeedKmh: number;
  engine: string;
  drivetrain: string;
  weightKg: number;
  tagline: string;
  description: string;
  highlights: string[];
  addedDaysAgo: number;
  interestScore: number;
}

export const VEHICLES: Vehicle[] = [
  {
    id: "v-911-carrera",
    slug: "911-carrera",
    name: "Porsche 911 Carrera",
    modelFamily: "911",
    variant: "992.2 Rear-Wheel Drive",
    bodyStyle: "Coupe",
    year: 2025,
    priceINR: 19900000,
    condition: "New",
    mileageKm: 42,
    fuel: "Petrol",
    transmission: "PDK Automatic",
    availability: "In Showroom",
    image: "/img/911-carrera.webp",
    colorName: "GT Silver Metallic",
    colorHex: "#b8bec6",
    powerHP: 388,
    torqueNm: 450,
    zeroToHundred: 3.9,
    topSpeedKmh: 294,
    engine: "3.0L Twin-Turbo Flat-6",
    drivetrain: "RWD",
    weightKg: 1520,
    tagline: "The silhouette that defined six decades of speed.",
    description:
      "Purist rear-engine balance meets modern digital precision. Finished in iconic GT Silver Metallic with Sport Chrono Package and brushed aluminum inlays.",
    highlights: [
      "Sport Chrono Package with Mode Switch",
      "PASM Active Suspension (-10mm)",
      "HD-Matrix LED 4-Point Headlights",
      "BOSE Surround Sound System",
    ],
    addedDaysAgo: 3,
    interestScore: 94,
  },
  {
    id: "v-911-turbo-s",
    slug: "911-turbo-s",
    name: "Porsche 911 Turbo S",
    modelFamily: "911",
    variant: "Coupe · PCCB Equipped",
    bodyStyle: "Coupe",
    year: 2025,
    priceINR: 33500000,
    condition: "New",
    mileageKm: 18,
    fuel: "Petrol",
    transmission: "PDK Automatic",
    availability: "In Showroom",
    image: "/img/911-turbo-s.webp",
    colorName: "Jet Black Metallic",
    colorHex: "#111216",
    powerHP: 640,
    torqueNm: 800,
    zeroToHundred: 2.7,
    topSpeedKmh: 330,
    engine: "3.7L Twin-Turbo Flat-6",
    drivetrain: "AWD",
    weightKg: 1640,
    tagline: "Supercar physics engineered for every single morning.",
    description:
      "Our flagship grand touring missile. Variable-turbine twin turbochargers deliver effortless thrust, anchored by yellow-caliper Porsche Ceramic Composite Brakes.",
    highlights: [
      "Porsche Ceramic Composite Brakes (PCCB)",
      "Active Rear-Axle Steering & PDCC",
      "20/21-inch Forged Turbo S Exclusive Wheels",
      "Full Carbon Interior Package",
    ],
    addedDaysAgo: 1,
    interestScore: 98,
  },
  {
    id: "v-718-cayman",
    slug: "718-cayman",
    name: "Porsche 718 Cayman",
    modelFamily: "718",
    variant: "GTS 4.0 Flat-Six",
    bodyStyle: "Coupe",
    year: 2024,
    priceINR: 14800000,
    condition: "Pre-Owned",
    mileageKm: 4850,
    fuel: "Petrol",
    transmission: "Manual",
    availability: "In Showroom",
    image: "/img/718-cayman.webp",
    colorName: "Carmine Red",
    colorHex: "#b80d22",
    powerHP: 394,
    torqueNm: 420,
    zeroToHundred: 4.5,
    topSpeedKmh: 293,
    engine: "4.0L Naturally Aspirated Flat-6",
    drivetrain: "RWD (Mid-Engine)",
    weightKg: 1405,
    tagline: "Mid-engine purity paired with a six-speed gate.",
    description:
      "A collector-grade single-owner example finished in Carmine Red over Black Race-Tex. Naturally aspirated 7,800 RPM flat-six connected to a crisp manual gearbox.",
    highlights: [
      "6-Speed Short-Throw Manual Transmission",
      "Porsche Torque Vectoring (PTV)",
      "Sport Exhaust with Black Tailpipes",
      "Full Dealership Service History (Demo)",
    ],
    addedDaysAgo: 6,
    interestScore: 87,
  },
  {
    id: "v-taycan",
    slug: "taycan",
    name: "Porsche Taycan",
    modelFamily: "Taycan",
    variant: "Turbo S · 800V Architecture",
    bodyStyle: "Sedan",
    year: 2025,
    priceINR: 24500000,
    condition: "New",
    mileageKm: 65,
    fuel: "Electric",
    transmission: "Single-Speed EV",
    availability: "In Showroom",
    image: "/img/taycan.webp",
    colorName: "Ice Grey Metallic",
    colorHex: "#c9d2d8",
    powerHP: 938,
    torqueNm: 1110,
    zeroToHundred: 2.4,
    topSpeedKmh: 260,
    engine: "Dual Permanent-Magnet EV Motors",
    drivetrain: "AWD",
    weightKg: 2295,
    tagline: "Silence broken only by instantaneous physics.",
    description:
      "Next-generation electric performance with 800-volt rapid charging and overboost launch control. Finished in sculptural Ice Grey Metallic with panoramic roof.",
    highlights: [
      "800V Architecture (10–80% in ~18 mins)",
      "Porsche Active Ride Air Suspension",
      "Curved 16.8-inch Digital Cockpit",
      "Carbon Ceramic Brakes Included",
    ],
    addedDaysAgo: 2,
    interestScore: 91,
  },
  {
    id: "v-cayenne",
    slug: "cayenne",
    name: "Porsche Cayenne",
    modelFamily: "Cayenne",
    variant: "Coupe Turbo GT",
    bodyStyle: "SUV",
    year: 2024,
    priceINR: 25700000,
    condition: "New",
    mileageKm: 110,
    fuel: "Petrol",
    transmission: "PDK Automatic",
    availability: "In Showroom",
    image: "/img/cayenne.webp",
    colorName: "Basalt Grey Metallic",
    colorHex: "#4d5259",
    powerHP: 650,
    torqueNm: 850,
    zeroToHundred: 3.3,
    topSpeedKmh: 305,
    engine: "4.0L Twin-Turbo V8",
    drivetrain: "AWD",
    weightKg: 2245,
    tagline: "Track-bred V8 aggression in a commanding silhouette.",
    description:
      "The sports car of SUVs pushed to its peak. Titanium center exhaust, carbon roof contour, and adaptive air suspension calibrated for Indian grand touring.",
    highlights: [
      "Titanium Sports Exhaust System",
      "Adaptive 3-Chamber Air Suspension",
      "Carbon-Fiber Rear Diffuser & Roof",
      "Burmester High-End 3D Audio",
    ],
    addedDaysAgo: 8,
    interestScore: 84,
  },
  {
    id: "v-panamera",
    slug: "panamera",
    name: "Porsche Panamera",
    modelFamily: "Panamera",
    variant: "Turbo E-Hybrid Executive",
    bodyStyle: "Sedan",
    year: 2025,
    priceINR: 23200000,
    condition: "New",
    mileageKm: 54,
    fuel: "Hybrid",
    transmission: "PDK Automatic",
    availability: "On Order",
    image: "/img/panamera.webp",
    colorName: "Chalk Silver Metallic",
    colorHex: "#9fa3a9",
    powerHP: 670,
    torqueNm: 930,
    zeroToHundred: 3.2,
    topSpeedKmh: 315,
    engine: "4.0L Twin-Turbo V8 + E-Motor",
    drivetrain: "AWD",
    weightKg: 2360,
    tagline: "First-class sanctuary wired to a twin-turbo V8.",
    description:
      "Effortless executive authority with whisper-quiet electric city range and continental V8 pace. Rear lounge seating finished in Espresso Club leather.",
    highlights: [
      "E-Hybrid Electric-Only City Mode",
      "Executive Rear Lounge Seating",
      "Four-Zone Climate & Acoustic Glass",
      "Rear-Axle Steering Included",
    ],
    addedDaysAgo: 12,
    interestScore: 79,
  },
  {
    id: "v-macan",
    slug: "macan",
    name: "Porsche Macan",
    modelFamily: "Macan",
    variant: "GTS Sport Chrono",
    bodyStyle: "SUV",
    year: 2023,
    priceINR: 11200000,
    condition: "Pre-Owned",
    mileageKm: 9200,
    fuel: "Petrol",
    transmission: "PDK Automatic",
    availability: "In Showroom",
    image: "/img/macan.webp",
    colorName: "Volcano Grey Metallic",
    colorHex: "#3a3e45",
    powerHP: 434,
    torqueNm: 550,
    zeroToHundred: 4.3,
    topSpeedKmh: 272,
    engine: "2.9L Twin-Turbo V6",
    drivetrain: "AWD",
    weightKg: 1960,
    tagline: "Compact agility engineered for daily precision.",
    description:
      "Immaculately maintained pre-owned Macan GTS with air suspension lowered 10mm, satin black RS Spyder Design wheels, and full extended warranty eligibility.",
    highlights: [
      "Lowered GTS Sport Air Suspension",
      "RS Spyder Design 21-inch Wheels",
      "Panoramic Fixed Glass Roof",
      "Single Owner · Low Kilometres",
    ],
    addedDaysAgo: 5,
    interestScore: 88,
  },
];

// Configurator definitions
export interface PaintOption {
  id: string;
  name: string;
  hex: string;
  metalness: number;
  roughness: number;
  priceDelta: number;
  tag: string;
}

export interface WheelOption {
  id: string;
  name: string;
  spokes: "twin" | "cross" | "centerlock";
  finishHex: string;
  priceDelta: number;
}

export interface InteriorOption {
  id: string;
  name: string;
  seatHex: string;
  accentHex: string;
  priceDelta: number;
}

export interface TrimOption {
  id: "carrera" | "turbo-s" | "gt3";
  name: string;
  subtitle: string;
  basePriceINR: number;
  powerHP: number;
  zeroToHundred: number;
  topSpeedKmh: number;
  hasWing: "none" | "turbo" | "gt3";
}

export interface CaliperOption {
  id: string;
  name: string;
  hex: string;
  priceDelta: number;
}

export const PAINT_OPTIONS: PaintOption[] = [
  { id: "gt-silver", name: "GT Silver Metallic", hex: "#bcc2c9", metalness: 0.9, roughness: 0.16, priceDelta: 0, tag: "Signature" },
  { id: "guards-red", name: "Guards Red", hex: "#c8102e", metalness: 0.35, roughness: 0.14, priceDelta: 0, tag: "Iconic" },
  { id: "obsidian-black", name: "Jet Black Metallic", hex: "#121317", metalness: 0.85, roughness: 0.15, priceDelta: 180000, tag: "Stealth" },
  { id: "chalk", name: "Chalk", hex: "#c4c1b9", metalness: 0.18, roughness: 0.18, priceDelta: 520000, tag: "Special" },
  { id: "gentian-blue", name: "Gentian Blue Metallic", hex: "#1d3563", metalness: 0.88, roughness: 0.16, priceDelta: 240000, tag: "Metallic" },
  { id: "racing-yellow", name: "Racing Yellow", hex: "#e6b800", metalness: 0.25, roughness: 0.15, priceDelta: 0, tag: "Track" },
  { id: "aventurine-green", name: "Aventurine Green", hex: "#2f3d36", metalness: 0.82, roughness: 0.18, priceDelta: 340000, tag: "Bespoke" },
  { id: "ice-grey", name: "Ice Grey Metallic", hex: "#cfd6dc", metalness: 0.86, roughness: 0.14, priceDelta: 480000, tag: "PTS" },
];

export const WHEEL_OPTIONS: WheelOption[] = [
  { id: "carrera-s", name: "Carrera Classic 5-Twin", spokes: "twin", finishHex: "#c9ced6", priceDelta: 0 },
  { id: "rs-spyder", name: "RS Spyder Cross-Spoke", spokes: "cross", finishHex: "#6f747d", priceDelta: 460000 },
  { id: "gt3-forged", name: "GT3 Center-Lock Forged", spokes: "centerlock", finishHex: "#1c1d22", priceDelta: 780000 },
];

export const INTERIOR_OPTIONS: InteriorOption[] = [
  { id: "obsidian-red", name: "Obsidian Leather · Red Stitch", seatHex: "#151518", accentHex: "#d5001c", priceDelta: 0 },
  { id: "bordeaux", name: "Bordeaux Red Club Leather", seatHex: "#4d141c", accentHex: "#9c2231", priceDelta: 690000 },
  { id: "cognac", name: "Truffle / Cognac Heritage", seatHex: "#6c4732", accentHex: "#c99768", priceDelta: 740000 },
  { id: "slate-chalk", name: "Slate Grey · Chalk Alcantara", seatHex: "#2e3138", accentHex: "#c9c6be", priceDelta: 560000 },
];

export const TRIM_OPTIONS: TrimOption[] = [
  {
    id: "carrera",
    name: "911 Carrera",
    subtitle: "Clean fastback silhouette · Pure balance",
    basePriceINR: 19900000,
    powerHP: 388,
    zeroToHundred: 3.9,
    topSpeedKmh: 294,
    hasWing: "none",
  },
  {
    id: "turbo-s",
    name: "911 Turbo S",
    subtitle: "Active aero wing · Twin-turbo flagship",
    basePriceINR: 33500000,
    powerHP: 640,
    zeroToHundred: 2.7,
    topSpeedKmh: 330,
    hasWing: "turbo",
  },
  {
    id: "gt3",
    name: "911 GT3 Track",
    subtitle: "Swan-neck carbon wing · Center-lock forged",
    basePriceINR: 28900000,
    powerHP: 502,
    zeroToHundred: 3.4,
    topSpeedKmh: 318,
    hasWing: "gt3",
  },
];

export const CALIPER_OPTIONS: CaliperOption[] = [
  { id: "red", name: "Guards Red", hex: "#d5001c", priceDelta: 0 },
  { id: "yellow", name: "PCCB Yellow", hex: "#f5c400", priceDelta: 1450000 },
  { id: "black", name: "High-Gloss Black", hex: "#141518", priceDelta: 180000 },
  { id: "silver", name: "Brushed Silver", hex: "#c8cdd4", priceDelta: 95000 },
];
