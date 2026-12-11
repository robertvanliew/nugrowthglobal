/**
 * The four capability pillars (Keith's December 2026 copy guide).
 * Courier wording is non-regulated transport only (no clinical or specimen transport).
 * Equipment supply is non-restricted items only; cybersecurity excludes clearance, CMMC and FedRAMP work.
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
  unspsc: string[];
  title: string;
  metaDescription: string;
  /** First paragraph: a direct, quotable answer */
  intro: string;
  bullets: [string, string, string];
  scope: ServiceRow[];
  pricing: string;
  /** What a buyer should send for a fast quote */
  send: string[];
  /** A boundary stated plainly on the page, when the pillar needs one */
  limits?: string;
}

export const services: ServicePillar[] = [
  {
    slug: "courier-logistics",
    name: "Courier, messenger and scheduled logistics",
    short: "Courier and logistics",
    naics: ["492110", "492210"],
    psc: ["R602"],
    nigp: ["962-24"],
    unspsc: ["78102200"],
    title: "Courier and Scheduled Logistics for Agencies | Nugrowth Global",
    metaDescription:
      "Scheduled inter-office mail and pouch routes, same-day document and parcel runs, and timestamped chain-of-custody sign-off for agencies in Virginia.",
    intro:
      "Nugrowth Global provides time-sensitive, non-regulated local and regional transport for government offices, courthouses, universities and prime contractors: scheduled inter-office mail and pouch routes, same-day parcel and document runs, and administrative supply transfers, each with a timestamped chain-of-custody sign-off.",
    bullets: [
      "Scheduled inter-office mail and pouch routes",
      "Same-day parcel, document and administrative supply runs",
      "Timestamped chain-of-custody sign-off on every handoff",
    ],
    scope: [
      { service: "Scheduled routes", covers: "Inter-office mail and pouch runs between agency sites, courthouses and campuses on a fixed schedule.", terms: "Recurring, per route" },
      { service: "Same-day runs", covers: "Parcels, legal filings, procurement packages and signed documents delivered the same day.", terms: "Per delivery or per mile" },
      { service: "Administrative supply transfers", covers: "Office and administrative supplies moved between sites and warehouses.", terms: "Per run" },
      { service: "Chain-of-custody sign-off", covers: "Pickup and delivery timestamped and signed for at each handoff, with logs available to the contracting office.", terms: "Included" },
      { service: "Micro-purchases and BPAs", covers: "Single runs paid by P-Card, or recurring call orders under a blanket purchase agreement.", terms: "Per order" },
    ],
    pricing: "Per route, per mile or a monthly fixed rate for recurring schedules.",
    send: ["Pickup and delivery addresses, or the route", "Schedule, time windows and frequency", "What is being moved and any handling needs", "Target start date and submission deadline", "Solicitation number or statement of work, if you have one"],
  },
  {
    slug: "custodial-services",
    name: "Custodial and janitorial facilities support",
    short: "Custodial and facilities support",
    naics: ["561720"],
    psc: ["S201"],
    nigp: ["910-39", "910-03", "910-09", "910-27"],
    unspsc: ["76110000"],
    title: "Custodial and Janitorial Services for Agencies | Nugrowth Global",
    metaDescription:
      "Scheduled janitorial, restroom sanitization, high-touch disinfection, floor care and event resets for administrative buildings, municipal offices and libraries.",
    intro:
      "Nugrowth Global provides interior cleaning and sanitation for administrative buildings, municipal offices, libraries and commercial facilities: nightly or scheduled janitorial, restroom sanitization, high-touch disinfection, floor care, trash and recycling removal, and pre- and post-event resets, all to documented site checklists and OSHA and SDS standards.",
    bullets: [
      "Nightly or scheduled janitorial and restroom sanitization",
      "High-touch disinfection, floor care, trash and recycling removal",
      "Documented site checklists to OSHA and SDS standards",
    ],
    scope: [
      { service: "Scheduled janitorial", covers: "Offices, common areas and break rooms: trash, surfaces, vacuuming and mopping, nightly or on your schedule.", terms: "Nightly, weekly or custom" },
      { service: "Restroom sanitization", covers: "Cleaning and disinfection of fixtures, floors and partitions; restocking paper and soap.", terms: "Daily or per shift" },
      { service: "High-touch disinfection", covers: "Door handles, rails, counters and shared equipment, on a set schedule.", terms: "Daily or per shift" },
      { service: "Floor care", covers: "Strip and wax, buffing, burnishing and carpet extraction.", terms: "Scheduled or one-time" },
      { service: "Trash and recycling removal", covers: "Collection and removal to the building's designated containers.", terms: "Per visit" },
      { service: "Event resets", covers: "Pre- and post-event cleaning for meeting rooms, auditoriums and public spaces.", terms: "One-time" },
      { service: "Quality assurance", covers: "Written checklists per area, SDS sheets on site and supervisor inspections, with issues fixed and reported back.", terms: "Included" },
    ],
    pricing: "A monthly fixed price based on square footage, tasks and frequency.",
    send: ["Building type and address of each site", "Square footage, floors and number of restrooms", "Tasks and how often you need them", "Service hours, security requirements and target start date", "Solicitation number or statement of work, if you have one"],
  },
  {
    slug: "equipment-supply",
    name: "Military, tactical and industrial equipment supply",
    short: "Tactical and industrial equipment",
    naics: ["423990"],
    psc: [],
    nigp: [],
    unspsc: ["46180000"],
    title: "Tactical, Protective and Industrial Equipment Supply | Nugrowth Global",
    metaDescription:
      "Sourcing, wholesale procurement and fulfillment of non-restricted tactical gear, field and protective equipment and facility hardware for public-sector buyers.",
    intro:
      "Nugrowth Global provides sourcing, wholesale procurement and fulfillment support for non-restricted military and tactical gear, field and protective equipment, and industrial and facility hardware, for public-sector buyers and prime-contractor supply chains.",
    bullets: [
      "Non-restricted military and tactical gear",
      "Field and protective equipment",
      "Industrial and facility hardware, sourced and fulfilled",
    ],
    scope: [
      { service: "Tactical gear", covers: "Non-restricted military and tactical apparel and accessories sourced to the item description or NSN in the solicitation.", terms: "Per order" },
      { service: "Field and protective equipment", covers: "Personal protective equipment and field gear for public-safety, facilities and field crews.", terms: "Per order" },
      { service: "Industrial and facility hardware", covers: "Hardware, tools and supplies for facilities and maintenance teams.", terms: "Per order" },
      { service: "Fulfillment support", covers: "Consolidated sourcing and delivery to the agency or a prime contractor's supply chain.", terms: "Per order or per contract" },
    ],
    pricing: "Quoted per item and quantity, with delivery terms stated in the quote.",
    send: ["Item descriptions, part numbers or NSNs", "Quantities and unit of issue", "Delivery location and required delivery date", "Compliance requirements named in the solicitation (for example Berry Amendment or TAA)", "Solicitation number, if you have one"],
    limits:
      "Non-restricted items only: no ITAR- or EAR-controlled articles. NSN and compliance requirements are confirmed per solicitation before quoting.",
  },
  {
    slug: "cybersecurity-support",
    name: "Cybersecurity and technical monitoring support",
    short: "Cybersecurity and technical support",
    naics: ["541519", "541512"],
    psc: [],
    nigp: ["920-37", "918-30", "208-88"],
    unspsc: ["43233200", "81111800"],
    title: "Cybersecurity and Technical Monitoring Support | Nugrowth Global",
    metaDescription:
      "Security-minded IT and computer-monitoring support, system and access hygiene, operational risk awareness and technical support for agencies and enterprises.",
    intro:
      "Nugrowth Global provides security-minded IT and computer-monitoring support, system and access hygiene, operational risk awareness and technical support services, aligned with agency and enterprise requirements.",
    bullets: [
      "IT and computer-monitoring support",
      "System and access hygiene",
      "Operational risk awareness and technical support",
    ],
    scope: [
      { service: "Monitoring support", covers: "Watching systems and alerts and escalating issues to the agency's IT owner.", terms: "Monthly or per engagement" },
      { service: "System and access hygiene", covers: "Account reviews, patch and update tracking, and access clean-up to the agency's policy.", terms: "Scheduled" },
      { service: "Operational risk awareness", covers: "Plain-language reviews of everyday risks: passwords, phishing, devices and access.", terms: "Per engagement" },
      { service: "Technical support", covers: "Help-desk style support for users, devices and office systems.", terms: "Hourly or monthly" },
    ],
    pricing: "Hourly, per engagement or a monthly support rate.",
    send: ["Number of users, devices and sites", "Systems in use and what needs monitoring or support", "Agency security policies that apply", "Target start date", "Solicitation number or statement of work, if you have one"],
    limits:
      "Scope excludes work that requires a security clearance, CMMC certification or FedRAMP authorization.",
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
