/**
 * The three service pillars (Keith's November 2026 update).
 * Medical wording is limited to pharmacy, clinic supply and administrative transport until Keith
 * confirms specimen-handling training (DOT/UN3373, OSHA bloodborne pathogens) and HIPAA procedures.
 */

export interface ServiceRow {
  service: string;
  covers: string;
  terms: string;
}

export interface ServicePillar {
  slug: string;
  name: string;
  /** Short name for nav, cards and the quote form */
  short: string;
  naics: string[];
  psc: string[];
  nigp: string[];
  title: string;
  metaDescription: string;
  /** First paragraph: a direct, quotable answer */
  intro: string;
  bullets: [string, string, string];
  scope: ServiceRow[];
  pricing: string;
}

export const services: ServicePillar[] = [
  {
    slug: "courier-logistics",
    name: "Scheduled courier and medical supply logistics",
    short: "Courier and medical supply logistics",
    naics: ["492110"],
    psc: ["R602"],
    nigp: ["962-24"],
    title: "Scheduled Courier Services for Agencies | Nugrowth Global",
    metaDescription:
      "Scheduled inter-office, municipal and agency courier routes, plus pharmacy and clinic supply transport, with proof of delivery. Richmond and Central Virginia.",
    intro:
      "Nugrowth Global runs scheduled courier routes for public agencies and healthcare systems in Virginia: inter-office and municipal mail and document runs, and pharmacy, clinic supply and medical administrative transport. Every run is time-definite and documented with proof of delivery.",
    bullets: [
      "Scheduled inter-office, municipal and agency courier routes",
      "Pharmacy, clinic supply and medical administrative transport",
      "Time-definite delivery with documented proof of receipt",
    ],
    scope: [
      { service: "Scheduled agency routes", covers: "Inter-office, municipal and agency mail and document runs on a fixed schedule.", terms: "Recurring, per route" },
      { service: "Pharmacy and clinic supply transport", covers: "Pharmacy orders, clinic supplies and medical administrative records moved between sites.", terms: "Recurring or on call" },
      { service: "Time-definite delivery", covers: "Pickup and delivery windows set in the contract and kept on every run.", terms: "Per stop" },
      { service: "Route logs and proof of delivery", covers: "Pickup and delivery times and recipient confirmation recorded for each stop.", terms: "Included" },
    ],
    pricing: "Per route, per mile or a monthly fixed rate for recurring schedules.",
  },
  {
    slug: "messenger-delivery",
    name: "Local messenger and same-day delivery",
    short: "Local messenger and same-day delivery",
    naics: ["492210"],
    psc: ["R602"],
    nigp: ["962-24"],
    title: "Same-Day Messenger and Local Delivery | Nugrowth Global",
    metaDescription:
      "Same-day legal, procurement and administrative document delivery and dedicated shuttle runs across Richmond, Henrico and Central Virginia. Micro-purchases and BPAs.",
    intro:
      "Nugrowth Global delivers same-day legal, procurement and administrative documents and runs dedicated shuttle routes across Richmond, Henrico and Central Virginia. Buyers can order a single run on a purchase card or set up recurring service under a blanket purchase agreement (BPA).",
    bullets: [
      "Same-day legal, procurement and administrative document delivery",
      "Dedicated regional shuttle runs across Richmond, Henrico and Central Virginia",
      "Micro-purchase and recurring blanket purchase agreement (BPA) support",
    ],
    scope: [
      { service: "Same-day document delivery", covers: "Legal filings, procurement packages, signed contracts and administrative documents.", terms: "Per delivery" },
      { service: "Dedicated shuttle runs", covers: "Repeating runs between agency sites on a set route and schedule.", terms: "Recurring, per route" },
      { service: "On-demand pickups", covers: "Single pickups and drop-offs called in the same day.", terms: "Per delivery or per mile" },
      { service: "Micro-purchases and BPAs", covers: "Single runs paid by purchase card, or call orders under a blanket purchase agreement.", terms: "Per order" },
    ],
    pricing: "Per delivery, per mile, or fixed call-order rates under a BPA.",
  },
  {
    slug: "custodial-services",
    name: "Commercial and government custodial services",
    short: "Custodial services",
    naics: ["561720"],
    psc: ["S201"],
    nigp: ["910-39"],
    title: "Custodial and Janitorial Services for Agencies | Nugrowth Global",
    metaDescription:
      "Routine janitorial, day porter, floor care and high-touch disinfection for public buildings in Virginia, with quality-assurance checklists and site supervision.",
    intro:
      "Nugrowth Global provides custodial services for public buildings and institutional facilities in Virginia: routine janitorial and sanitization, day porter support, floor care and high-touch disinfection, with quality-assurance checklists and responsive site supervision.",
    bullets: [
      "Routine janitorial, sanitization and facility upkeep for public buildings",
      "Day porter support, floor care and high-touch disinfection",
      "Quality-assurance checklists and responsive site supervision",
    ],
    scope: [
      { service: "Routine janitorial", covers: "Offices, common areas, restrooms and break rooms: trash, surfaces, vacuuming and mopping.", terms: "Daily, weekly or custom" },
      { service: "Day porter", covers: "On-site staff during business hours for restrooms, lobbies, spills and touch points.", terms: "Business hours" },
      { service: "Floor care", covers: "Strip and wax, buffing, burnishing and carpet extraction.", terms: "Scheduled or one-time" },
      { service: "High-touch disinfection", covers: "Door handles, rails, counters and shared equipment, on a set schedule.", terms: "Daily or per shift" },
      { service: "Quality assurance", covers: "Written checklists per area and supervisor inspections, with issues fixed and reported back.", terms: "Included" },
    ],
    pricing: "A monthly fixed price based on square footage, tasks and frequency.",
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
