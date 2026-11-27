import { company } from "../config/company";

export interface Faq {
  q: string;
  a: string;
}

const naicsList = company.naics.map((n) => `${n.code} (${n.label})`).join(", ");

/** Every answer states only confirmed facts. Flag-dependent answers appear only when the flag is true. */
export const faqs: Record<string, Faq[]> = {
  "government-buyers": [
    {
      q: `How do I request a quote from ${company.legalName}?`,
      a: "Use the quote form on this site. Choose the supply category, describe the items, add the delivery location and attach the RFQ as a PDF if you have one. You get a written, itemized quote within one business day.",
    },
    {
      q: "How fast do you answer purchase-card buys?",
      a: "Quotes for purchase-card buys are returned the same or next business day.",
    },
    ...(company.acceptsPurchaseCards
      ? [{ q: "Do you accept government purchase cards?", a: "Yes. Government purchase cards are accepted." }]
      : []),
    {
      q: `What NAICS codes does ${company.shortName} use?`,
      a: `${naicsList}. The primary code is ${company.naics.find((n) => n.primary)?.code}.`,
    },
    {
      q: "Where do you deliver?",
      a: "To government buyers in Virginia and across the United States.",
    },
    {
      q: "Can you provide manufacturer and part documentation?",
      a: "Yes. Supplies come through authorized distributors, and manufacturer, part number and spec documentation is provided on request with the quote.",
    },
    {
      q: `Is ${company.shortName} a small business?`,
      a: `Yes. ${company.legalName} is a Virginia small business formed in ${company.formedYear}.${company.registrations.swamCertified ? " It is certified as a SWaM business by the Virginia Department of Small Business and Supplier Diversity." : ""}`,
    },
  ],

  "hardware-fasteners": [
    {
      q: "What is the difference between Grade 5 and Grade 8 bolts?",
      a: "Both are SAE J429 grades. Grade 5 is medium-carbon steel with a minimum tensile strength of 120,000 psi (up to 1 in.). Grade 8 is alloy steel rated to 150,000 psi for high-load joints.",
    },
    {
      q: "What are the metric equivalents?",
      a: "Under ISO 898-1, property class 8.8 is roughly equivalent to SAE Grade 5, and class 10.9 to Grade 8.",
    },
    {
      q: "Can you quote by part number or NSN?",
      a: "Yes. Send the manufacturer part number or NSN. If we propose a substitute, the quote names it and its documentation for your approval.",
    },
  ],

  "safety-ppe": [
    {
      q: "Which glove cut level do I need?",
      a: "ANSI/ISEA 105 rates cut resistance from A1 to A9. A2 to A3 suits light material handling, A4 to A5 suits sheet metal and glass, and A6 and above is for high-hazard cutting. Tell us the task and we quote gloves rated to match.",
    },
    {
      q: "What is the difference between exam-grade and industrial nitrile gloves?",
      a: "Exam-grade nitrile gloves are medical devices tested to ASTM D6319. Industrial-grade gloves are for cleaning, maintenance and food service and are not for medical use. Say which grade your requirement calls for.",
    },
    {
      q: "Which first aid kit meets the workplace standard?",
      a: "ANSI/ISEA Z308.1 defines Class A kits for common workplace injuries and Class B kits for larger or higher-risk sites. Tell us the headcount and setting and we quote the matching class and refills.",
    },
  ],

  "workwear-uniforms": [
    {
      q: "Which high-visibility class do my crews need?",
      a: "ANSI/ISEA 107 Type R Class 2 is the usual minimum for workers near traffic over 25 mph. Class 3 adds sleeves and more reflective material for traffic over 50 mph, poor visibility or night work.",
    },
    {
      q: "Can you supply Berry Amendment compliant textiles?",
      a: "For Department of Defense requirements that call for U.S.-made textiles, tell us in your request and we will quote compliant items only.",
    },
    {
      q: "Do you add logos or name tapes?",
      a: "Yes. Uniform shirts and polos can be quoted with embroidery or name tapes to your standard.",
    },
  ],

  "janitorial-paper": [
    {
      q: "Will your paper towels and tissue fit our dispensers?",
      a: "Send the dispenser make and model, or a photo of the label, and we quote refills sized to fit.",
    },
    {
      q: "How do I choose a can liner?",
      a: "Match the liner to the can's capacity in gallons, then to the load: high-density liners for paper and office waste, LLDPE liners for heavier or sharp waste. Send the can sizes and what goes in them.",
    },
    {
      q: "Do you supply EPA-registered disinfectants?",
      a: "Yes. Disinfectants are quoted with their EPA registration number, so you can check the label claims your facility needs.",
    },
  ],

  supplies: [
    {
      q: `What supplies does ${company.shortName} sell to government buyers?`,
      a: "Hardware and fasteners, safety gear and PPE, workwear and uniforms, and janitorial and paper supplies.",
    },
    {
      q: "Where do your supplies come from?",
      a: "From authorized distributors. Manufacturer and part documentation is provided on request.",
    },
    {
      q: "How fast can I get a price?",
      a: "Within one business day, in writing and itemized, with lead time.",
    },
  ],
};

/** Standards each category is commonly specified against. Reference text, not certifications. */
export const standards: Record<string, { code: string; covers: string }[]> = {
  "hardware-fasteners": [
    { code: "SAE J429", covers: "Inch-series bolt grades 2, 5 and 8" },
    { code: "ISO 898-1", covers: "Metric property classes 8.8, 10.9 and 12.9" },
    { code: "ASTM A307", covers: "Carbon steel bolts and studs" },
    { code: "ASTM F593", covers: "Stainless steel bolts, screws and studs" },
  ],
  "safety-ppe": [
    { code: "ANSI/ISEA 105", covers: "Cut, puncture and abrasion ratings for work gloves" },
    { code: "ASTM D6319", covers: "Nitrile examination gloves for medical use" },
    { code: "ANSI Z87.1", covers: "Eye and face protection" },
    { code: "ANSI/ISEA Z308.1", covers: "Workplace first aid kits, Class A and Class B" },
    { code: "42 CFR 84", covers: "NIOSH approval of respirators, including N95" },
  ],
  "workwear-uniforms": [
    { code: "ANSI/ISEA 107", covers: "High-visibility safety apparel, Types O, R and P, Classes 1 to 3" },
    { code: "NFPA 2112", covers: "Flame-resistant garments for flash fire protection" },
    { code: "ASTM F1506", covers: "Arc-rated garments for electrical workers" },
    { code: "10 U.S.C. 2533a", covers: "Berry Amendment domestic-source rule for DoD textiles" },
  ],
  "janitorial-paper": [
    { code: "EPA registration", covers: "Required for any product sold as a disinfectant or sanitizer" },
    { code: "Green Seal GS-37", covers: "Cleaning products for industrial and institutional use" },
    { code: "Green Seal GS-1", covers: "Sanitary paper: towels, tissue and napkins" },
    { code: "EPA CPG", covers: "Recycled-content guidelines for federal paper purchases" },
  ],
};

export function faqSchema(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
