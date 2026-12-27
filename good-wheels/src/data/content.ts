export interface Testimonial {
  id: string;
  name: string;
  city: string;
  vehicle: string;
  rating: number;
  quote: string;
  date: string;
  isDemo: boolean;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Aarav M.",
    city: "Mumbai",
    vehicle: "Porsche 911 Turbo S",
    rating: 5,
    quote:
      "The private evening reveal felt closer to a gallery opening than a dealership handover. Every specification detail was briefed without a single rushed moment.",
    date: "Sample Demo Review",
    isDemo: true,
  },
  {
    id: "t2",
    name: "Meera K.",
    city: "Bengaluru",
    vehicle: "Porsche Taycan Turbo S",
    rating: 5,
    quote:
      "Comparing charging economics alongside the live configurator made transitioning to an 800V electric sports sedan completely effortless.",
    date: "Sample Demo Review",
    isDemo: true,
  },
  {
    id: "t3",
    name: "Rohan S.",
    city: "New Delhi",
    vehicle: "Porsche 718 Cayman GTS",
    rating: 5,
    quote:
      "Finding a clean manual GTS 4.0 in Carmine Red felt impossible until Good Wheels curated the exact chassis with full provenance documentation.",
    date: "Sample Demo Review",
    isDemo: true,
  },
  {
    id: "t4",
    name: "Kabir D.",
    city: "Hyderabad",
    vehicle: "Porsche Cayenne Turbo GT",
    rating: 5,
    quote:
      "Zero pressure, razor-sharp market pricing insight, and a seamless concierge trade-in experience. It sets a completely new benchmark in India.",
    date: "Sample Demo Review",
    isDemo: true,
  },
];

export interface Offer {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  detail: string;
  availability: string;
  image: string;
  vehicleId: string;
}

export const EXCLUSIVE_OFFERS: Offer[] = [
  {
    id: "off-1",
    eyebrow: "Limited Allocation · Demo Offer",
    title: "Bespoke Financing on 911 Carrera",
    description:
      "Illustrative structured lease and balloon finance programmes tailored for 2025 showroom allocations, subject to credit approval and dealership confirmation.",
    detail: "Indicative 8.45% p.a. · 36–60 Months",
    availability: "Subject to allocation",
    image: "/img/detail-front.webp",
    vehicleId: "v-911-carrera",
  },
  {
    id: "off-2",
    eyebrow: "Electric Ownership · Demo Offer",
    title: "Complimentary Home Wallbox Package",
    description:
      "Demo preview offer: paired AC home charger installation consultation and 2-year scheduled maintenance overview on new Taycan reservations.",
    detail: "Estimated value ₹3.5 L (illustrative)",
    availability: "Showroom vehicles only",
    image: "/img/taycan.webp",
    vehicleId: "v-taycan",
  },
  {
    id: "off-3",
    eyebrow: "Curated Pre-Owned · Demo Offer",
    title: "111-Point Approved Valuation Trade-In",
    description:
      "Upgrade seamlessly from your current performance vehicle with an indicative digital valuation and white-glove enclosed transport.",
    detail: "Quote valid after physical inspection",
    availability: "Available on enquiry",
    image: "/img/detail-wheel.webp",
    vehicleId: "v-718-cayman",
  },
];

export interface JournalArticle {
  id: string;
  category: string;
  title: string;
  readTime: string;
  date: string;
  image: string;
  excerpt: string;
  body: string[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: "j1",
    category: "Engineering",
    title: "Why the Rear-Engine Silhouette Still Wins",
    readTime: "4 min read",
    date: "Dec 2026",
    image: "/img/detail-rear.webp",
    excerpt:
      "Six decades of refining traction physics under braking and corner exit explain why the 911 posture remains unmistakable.",
    body: [
      "Conventional automotive wisdom pushes mass toward the center. Porsche spent sixty years proving that deliberate mass over the driven rear axle delivers extraordinary braking stability and launch traction.",
      "With active rear-axle steering, dynamic chassis control, and wider forged rear rubber, the modern 992 platform neutralizes historical pendulum effects while preserving its tactile signature feedback.",
      "From a design perspective, that mechanical honesty created the single most recognizable roofline in industrial history — a continuous flyline engineered around aerodynamics rather than ornament.",
    ],
  },
  {
    id: "j2",
    category: "Electrification",
    title: "Living With 800-Volt Performance in India",
    readTime: "5 min read",
    date: "Nov 2026",
    image: "/img/taycan.webp",
    excerpt:
      "How the Taycan's thermal management and rapid DC architecture transform long-distance expressway grand touring.",
    body: [
      "Most electric vehicles operate at 400 volts. The Taycan doubles that architecture to 800 volts, allowing thinner copper harnesses, lower thermal buildup, and repeatable full-power launches.",
      "Paired with a dedicated home AC wallbox for daily top-ups and emerging high-output expressway hubs between major metros, electric grand touring moves seamlessly into everyday ownership.",
      "Regenerative braking handles up to 90% of routine deceleration smoothly, preserving optional ceramic rotors well past typical service intervals.",
    ],
  },
  {
    id: "j3",
    category: "Ownership Guide",
    title: "Choosing Between New Allocation & Curated Pre-Owned",
    readTime: "3 min read",
    date: "Oct 2026",
    image: "/img/detail-front.webp",
    excerpt:
      "A transparent breakdown of lead times, Paint-to-Sample configurability, and depreciation curves across the lineup.",
    body: [
      "Ordering a bespoke allocation offers complete freedom across Paint-to-Sample finishes, stitching colors, and carbon packages — ideal when building a long-term keeper.",
      "Curated low-mileage pre-owned examples like a manual 718 Cayman GTS 4.0 eliminate build wait times and frequently capture desirable options already absorbed by the first owner.",
      "Always verify complete service logs, paint depth readings, over-rev reports on manual gearboxes, and active extended warranty eligibility prior to final commitment.",
    ],
  },
];

export interface ShowroomBay {
  id: string;
  bayNumber: string;
  name: string;
  subtitle: string;
  image: string;
  vehicleId: string;
  ambientNote: string;
  hotspots: Array<{
    x: number;
    y: number;
    label: string;
    detail: string;
  }>;
}

export const SHOWROOM_BAYS: ShowroomBay[] = [
  {
    id: "bay-1",
    bayNumber: "BAY 01",
    name: "The Heritage Gallery",
    subtitle: "Porsche 911 Carrera · GT Silver Metallic",
    image: "/img/911-carrera.webp",
    vehicleId: "v-911-carrera",
    ambientNote: "Overhead 5600K linear blades with red perimeter grazing.",
    hotspots: [
      { x: 44, y: 50, label: "4-Point HD Matrix LED", detail: "Adaptive projection up to 600m with anti-dazzle masking." },
      { x: 60, y: 71, label: "20\" Forged Classic Alloy", detail: "Low unsprung mass paired with 6-piston monobloc calipers." },
      { x: 74, y: 40, label: "Signature Flyline", detail: "Low-drag teardrop silhouette sculpted for zero-lift balance." },
    ],
  },
  {
    id: "bay-2",
    bayNumber: "BAY 02",
    name: "The Midnight Vault",
    subtitle: "Porsche 911 Turbo S · Jet Black Metallic",
    image: "/img/911-turbo-s.webp",
    vehicleId: "v-911-turbo-s",
    ambientNote: "Diffused softbox ceiling engineered for dark metallic clarity.",
    hotspots: [
      { x: 73, y: 43, label: "Active Aero Wing", detail: "Auto-deploys for speed or downforce in Performance Mode." },
      { x: 70, y: 54, label: "Full-Width Light Bar", detail: "Three-dimensional optical strip visible across all horizons." },
      { x: 49, y: 70, label: "PCCB Ceramic Brakes", detail: "Yellow-caliper carbon-ceramic discs cut rotating mass by 50%." },
    ],
  },
  {
    id: "bay-3",
    bayNumber: "BAY 03",
    name: "The Electric Atelier",
    subtitle: "Porsche Taycan Turbo S · Ice Grey Metallic",
    image: "/img/taycan.webp",
    vehicleId: "v-taycan",
    ambientNote: "Monolithic concrete architecture with razor overhead light blade.",
    hotspots: [
      { x: 45, y: 52, label: "Air Curtain Intakes", detail: "Channels airflow directly past front wheels to cut drag to 0.22 Cd." },
      { x: 60, y: 69, label: "Aero-Blade Forged Wheels", detail: "Optimized efficiency rims housing yellow ceramic calipers." },
      { x: 56, y: 39, label: "Panoramic Glass Canopy", detail: "Variable light-control roof with infrared heat rejection." },
    ],
  },
  {
    id: "bay-4",
    bayNumber: "BAY 04",
    name: "The Track Pavilion",
    subtitle: "Porsche 718 Cayman GTS 4.0 · Carmine Red",
    image: "/img/718-cayman.webp",
    vehicleId: "v-718-cayman",
    ambientNote: "High-contrast track lane strips highlighting mid-engine stance.",
    hotspots: [
      { x: 69, y: 57, label: "Side Air Intake", detail: "Feeds cool oxygen directly into the 4.0L mid-mounted flat-six." },
      { x: 49, y: 69, label: "Satin Black 20\" Wheels", detail: "Track-rated rubber wrapping red-caliper cross-drilled discs." },
      { x: 35, y: 53, label: "Bi-Xenon / LED Pod", detail: "Precision low-nose lighting aligned to the front fenders." },
    ],
  },
];

export interface QuizQuestion {
  id: string;
  question: string;
  options: Array<{
    id: string;
    label: string;
    sublabel: string;
    weights: Record<string, number>;
  }>;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "drive",
    question: "How do you envision most of your journeys?",
    options: [
      {
        id: "weekend",
        label: "Spirited weekend & canyon drives",
        sublabel: "Sharp steering, visceral sound, emotional connection",
        weights: { "v-911-carrera": 3, "v-718-cayman": 4, "v-911-turbo-s": 2 },
      },
      {
        id: "daily-sport",
        label: "Effortless daily speed & prestige",
        sublabel: "Commanding acceleration with refined grand touring comfort",
        weights: { "v-911-carrera": 4, "v-911-turbo-s": 4, "v-taycan": 3 },
      },
      {
        id: "family",
        label: "Elevated family & expressway touring",
        sublabel: "Generous cabin room with genuine Porsche handling",
        weights: { "v-cayenne": 4, "v-panamera": 3, "v-macan": 3 },
      },
      {
        id: "electric",
        label: "Futuristic whisper-quiet electric pace",
        sublabel: "Instant torque, zero tailpipe emissions, 800V tech",
        weights: { "v-taycan": 5, "v-panamera": 2 },
      },
    ],
  },
  {
    id: "body",
    question: "Which silhouette speaks to you first?",
    options: [
      {
        id: "coupe",
        label: "Low-slung 2-door sports coupe",
        sublabel: "Timeless proportions and unmistakable profile",
        weights: { "v-911-carrera": 4, "v-911-turbo-s": 4, "v-718-cayman": 4 },
      },
      {
        id: "sedan",
        label: "Four-door sculpted executive sedan",
        sublabel: "Long sweeping roofline with rear passenger luxury",
        weights: { "v-panamera": 5, "v-taycan": 4 },
      },
      {
        id: "suv",
        label: "Athletic luxury performance SUV",
        sublabel: "High seating position and all-road composure",
        weights: { "v-cayenne": 5, "v-macan": 4 },
      },
    ],
  },
  {
    id: "budget",
    question: "What indicative budget range fits your target?",
    options: [
      {
        id: "tier1",
        label: "Under ₹1.6 Crore",
        sublabel: "Smart entry into pure Stuttgart engineering",
        weights: { "v-macan": 5, "v-718-cayman": 5 },
      },
      {
        id: "tier2",
        label: "₹1.6 Cr – ₹2.45 Crore",
        sublabel: "Core icons and executive flagships",
        weights: { "v-911-carrera": 4, "v-panamera": 4, "v-taycan": 4 },
      },
      {
        id: "tier3",
        label: "₹2.5 Crore & above",
        sublabel: "Uncompromised flagship performance",
        weights: { "v-911-turbo-s": 5, "v-cayenne": 4, "v-taycan": 2 },
      },
    ],
  },
  {
    id: "character",
    question: "Pick the cabin character that thrills you most.",
    options: [
      {
        id: "analog",
        label: "Tactile driver-focused & purist",
        sublabel: "Analog rev counter, tight cockpit, direct feedback",
        weights: { "v-718-cayman": 4, "v-911-carrera": 3 },
      },
      {
        id: "digital",
        label: "Futuristic glass cockpit & tech",
        sublabel: "Curved digital instrumentation and air ride",
        weights: { "v-taycan": 4, "v-panamera": 3, "v-cayenne": 2 },
      },
      {
        id: "apex",
        label: "Apex luxury & carbon aggression",
        sublabel: "Flagship power, ceramic brakes, ultimate status",
        weights: { "v-911-turbo-s": 5, "v-cayenne": 3 },
      },
    ],
  },
];
