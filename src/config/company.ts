/**
 * Single source of truth for every company fact on the site AND the capability statement PDF.
 *
 * RULE: an empty string, an empty list or a `false` flag hides that row everywhere.
 * Never type a placeholder, "pending" or a guess into a value. Leave it empty until
 * the real fact exists, then fill it in. No other code change is needed.
 *
 * Still needed from Keith: UEI and CAGE (SAM.gov registration in progress), SWaM certificate (application in progress),
 *   confirmed NIGP titles, and NIGP codes for equipment supply.
 *
 * Not published on purpose: the street address (city and state only) and the EIN
 *   (buyers get it from the W-9, on request).
 */

export interface Code {
  code: string;
  /** Official title; leave empty when not confirmed (tables then show only the code and its use) */
  label: string;
  primary?: boolean;
}

export const company = {
  legalName: "Nugrowth Global LLC",
  shortName: "Nugrowth Global",

  /** Bare domain, no protocol. */
  domain: "nugrowthglobal.com",
  /** Contact email. Must be on nugrowthglobal.com. */
  email: "procurement@nugrowthglobal.com",
  /** Business phone, e.g. "(540) 000-0000". */
  phone: "(804) 986-8246",
  /** City and state only. Never a street address. */
  location: { city: "Glen Allen", state: "VA", stateName: "Virginia", zip: "23060" },
  /** Public service area line */
  serviceArea: "Greater Richmond, Central Virginia and statewide or regional contracts",
  /** Public positioning line (footer, emails, signature, PDF) */
  tagline: "Integrated facilities support, custodial operations, defense supply and technical logistics for public-sector buyers",
  /** Virginia State Corporation Commission entity ID (public record) */
  vaSccId: "12109620",
  formedYear: 2026,

  /** Named contact shown on Government Buyers and the capability statement. */
  contact: { name: "Keith Lin Sutton Jr.", title: "Owner" },

  /**
   * Logo mark (the navy and gold "N" with a rising arrow), shown beside the "NUGROWTH GLOBAL" wordmark.
   * Redrawn as vector from Keith's logo PNG by tools/brand.mjs. Swap in his original vector if he supplies one.
   * mark: for paper backgrounds. markOnNavy: paper-and-gold version for the navy band and the PDF header.
   */
  logo: { mark: "/brand/nugrowth-mark.svg", markOnNavy: "/brand/nugrowth-mark-on-navy.svg" },

  identifiers: {
    /** UEI, not DUNS. DUNS is no longer used by SAM.gov. */
    uei: { value: "", show: false },
    cage: { value: "", show: false },
    eva: { value: "SUP376905", show: true },
  },

  /**
   * Registrations Keith has applied for, shown as "in progress" (his December 2026 guide).
   * Clear a line once it is issued, and fill the identifier or flag instead.
   */
  inProgress: {
    sam: "Registration in progress",
    swam: "Application in progress",
  },

  registrations: {
    samActive: false,
    evaRegistered: true,
    /** Virginia SBSD: small / minority-owned */
    swamCertified: false,
    microCertified: false,
    /** Only if certified and Keith wants it shown */
    veteranOwned: false,
    /** Ownership fact, shown as "minority-owned" (not "certified") until SWaM is issued */
    minorityOwned: false,
  },

  /** Government purchase cards (GPC) and ACH, per Keith (November 2026). */
  acceptsPurchaseCards: true,
  acceptsACH: true,
  /** Purchase orders on Net 30 terms */
  acceptsNet30PO: true,

  /**
   * Codes from Keith's December 2026 guide. Manufacturing NAICS 332999 and 339920 are left out on purpose:
   * Nugrowth sources and resells equipment, so 423990 (wholesaler) is the accurate code.
   */
  naics: [
    { code: "492110", label: "Couriers and Express Delivery Services", primary: true },
    { code: "492210", label: "Local Messengers and Local Delivery" },
    { code: "561720", label: "Janitorial Services" },
    { code: "423990", label: "Other Miscellaneous Durable Goods Merchant Wholesalers" },
    { code: "541519", label: "Other Computer Related Services" },
    { code: "541512", label: "Computer Systems Design Services" },
  ] as Code[],

  /** Federal PSC, Virginia NIGP and UNSPSC codes, as registered by Keith. NIGP titles left empty where not confirmed. */
  codesVerified: true,
  psc: [
    { code: "R602", label: "Support: Administrative, Courier/Messenger" },
    { code: "S201", label: "Housekeeping: Custodial Janitorial" },
  ] as Code[],
  nigp: [
    { code: "962-24", label: "Courier and Delivery Services, Including Air Courier", primary: true },
    { code: "910-39", label: "Janitorial and Custodial Services", primary: true },
    { code: "920-37", label: "", primary: true },
    { code: "910-03", label: "" },
    { code: "910-09", label: "" },
    { code: "910-27", label: "" },
    { code: "918-30", label: "" },
    { code: "208-88", label: "" },
  ] as Code[],
  unspsc: [
    { code: "78102200", label: "Postal and small parcel and courier services" },
    { code: "76110000", label: "Cleaning and janitorial services" },
    { code: "46180000", label: "Personal safety and protection" },
    { code: "43233200", label: "Security and protection software" },
    { code: "81111800", label: "System and system component administration services" },
  ] as Code[],

  /**
   * Capability statement. Generated by `npm run pdf` from this file.
   * Links appear wherever `available` is true.
   */
  capabilityStatement: {
    available: true,
    path: "/nugrowth-global-capability-statement.pdf",
  },

  /**
   * Two or three true, concrete details about the founder's logistics background.
   * The About page and the capability statement render them only when present.
   */
  founder: {
    name: "Keith Lin Sutton Jr.",
    background: [
      "Founder Keith Lin Sutton Jr. brings U.S. Navy supply and watchstanding discipline and commercial operations leadership to every contract.",
    ] as string[],
  },

  /** Cookieless analytics. Set to the site domain to load Plausible; empty loads nothing. */
  plausibleDomain: "",

  /**
   * Public profile URLs. Each one becomes a schema.org `sameAs` link.
   */
  profiles: {
    samGov: "",
    sbaSearch: "",
    eva: "",
    googleBusiness: "",
    linkedin: "",
  },

  /** Search console verification tokens (the content="" value only). */
  verification: {
    google: "",
    bing: "",
  },
} as const;

export type Company = typeof company;
