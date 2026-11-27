/**
 * Single source of truth for every company fact on the site AND the capability statement PDF.
 *
 * RULE: an empty string, an empty list or a `false` flag hides that row everywhere.
 * Never type a placeholder, "pending" or a guess into a value. Leave it empty until
 * the real fact exists, then fill it in. No other code change is needed.
 *
 * Still needed from Keith (NUGROWTH_BUILD_BRIEF.md, section 11):
 *   email, phone, contact name, city, logo SVG, final primary NAICS, verified PSC/NIGP,
 *   UEI, CAGE, eVA vendor ID, certifications, founder details, veteran status, card processor.
 *
 * Parked lanes (janitorial services, medical, transportation, IT, security) stay out of
 * this file entirely, even if they are registered in SAM.gov.
 */

export interface Code {
  code: string;
  label: string;
  primary?: boolean;
}

export const company = {
  legalName: "Nugrowth Global LLC",
  shortName: "Nugrowth Global",

  /** Bare domain, no protocol. */
  domain: "nugrowthglobal.com",
  /** Contact email. Must be on nugrowthglobal.com. */
  email: "",
  /** Business phone, e.g. "(540) 000-0000". */
  phone: "",
  /** City and state only. Never a street address. */
  location: { city: "", state: "VA", stateName: "Virginia" },
  formedYear: 2026,

  /** Named contact shown on Government Buyers and the capability statement. */
  contact: { name: "", title: "" },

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
    eva: { value: "", show: false },
  },

  registrations: {
    samActive: false,
    evaRegistered: false,
    /** Virginia SBSD: small / minority-owned */
    swamCertified: false,
    microCertified: false,
    /** Only if certified and Keith wants it shown */
    veteranOwned: false,
  },

  /** Set true once a card processor is live. */
  acceptsPurchaseCards: false,

  /** Keith must confirm the primary code before launch. It must match SAM.gov. */
  naics: [
    { code: "423840", label: "Industrial Supplies Merchant Wholesalers", primary: true },
    { code: "423710", label: "Hardware Merchant Wholesalers" },
    { code: "423850", label: "Service Establishment Equipment and Supplies Merchant Wholesalers" },
    { code: "424130", label: "Industrial and Personal Service Paper Merchant Wholesalers" },
    { code: "424350", label: "Clothing and Clothing Accessories Merchant Wholesalers" },
    { code: "423990", label: "Other Miscellaneous Durable Goods Merchant Wholesalers" },
  ] as Code[],

  /**
   * PSC and NIGP came from Keith's draft code bank and are UNVERIFIED.
   * Check each against the federal PSC manual and eVA's commodity code lookup,
   * then set codesVerified to true. Until then no PSC or NIGP code renders anywhere.
   */
  codesVerified: false,
  psc: [
    { code: "5305", label: "Screws" },
    { code: "5306", label: "Bolts" },
    { code: "5310", label: "Nuts and Washers" },
    { code: "6230", label: "Electric Portable and Hand Lighting Equipment" },
    { code: "8415", label: "Clothing, Special Purpose" },
    { code: "8540", label: "Toiletry Paper Products" },
  ] as Code[],
  nigp: [
    { code: "320-00", label: "Fasteners: Bolts, Nuts, Pins, Rivets, Screws" },
    { code: "345-00", label: "First Aid and Safety Equipment and Supplies" },
    { code: "445-00", label: "Hand Tools, Accessories and Supplies" },
    { code: "450-00", label: "Hardware and Related Items" },
    { code: "200-00", label: "Clothing: Uniform, Weather and Work Related" },
    { code: "485-00", label: "Janitorial Supplies, General Line" },
    { code: "640-00", label: "Paper and Plastic Products, Disposable" },
  ] as Code[],

  /**
   * Capability statement. Generate it with `npm run pdf` (built from this file),
   * then set `available: true`. Every link to it stays hidden until then.
   */
  capabilityStatement: {
    available: false,
    path: "/nugrowth-global-capability-statement.pdf",
  },

  /**
   * Two or three true, concrete details about the founder's logistics background.
   * The About page and the capability statement render them only when present.
   */
  founder: { name: "", background: [] as string[] },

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
