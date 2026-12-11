import { company } from "../config/company";

export interface Faq {
  q: string;
  a: string;
}

const naicsList = company.naics.map((n) => `${n.code} (${n.label})`).join(", ");
const payments = [
  company.acceptsPurchaseCards && "government purchase cards (P-Card)",
  company.acceptsACH && "ACH",
  company.acceptsNet30PO && "purchase orders on Net 30 terms",
].filter(Boolean) as string[];
const payment = payments.length > 1 ? `${payments.slice(0, -1).join(", ")} and ${payments.at(-1)}` : (payments[0] ?? "");

/** Every answer states only confirmed facts. Flag-dependent answers appear only when the flag is true. */
export const faqs: Record<string, Faq[]> = {
  "government-buyers": [
    {
      q: `How do I request a quote from ${company.legalName}?`,
      a: "Use the quote form or email procurement@nugrowthglobal.com. Include the service location or route, the scope, frequency or item and NSN details, and your target start date and submission deadline. Most Quick Quotes and micro-purchase estimates return within 24 business hours.",
    },
    ...(payment ? [{ q: "How can agencies pay?", a: `${company.legalName} accepts ${payment}.` }] : []),
    {
      q: `What NAICS codes does ${company.shortName} use?`,
      a: `${naicsList}. The primary code is ${company.naics.find((n) => n.primary)?.code}.`,
    },
    {
      q: "Is Nugrowth Global registered in eVA and SAM.gov?",
      a: `${company.legalName} is a registered eVA supplier (${company.identifiers.eva.value}). SAM.gov registration (UEI and CAGE) is in progress, and the Virginia SWaM certification application is in progress. Both will be listed here once issued.`,
    },
    {
      q: "Can I get your EIN and W-9?",
      a: "Yes. The EIN and a signed W-9 are provided on request. Ask in your quote request or by email.",
    },
    {
      q: "Do you work as a subcontractor?",
      a: "Yes. Nugrowth Global works as a prime on micro-purchases and Quick Quotes, and as a responsive Virginia small-business partner for prime contractors.",
    },
    {
      q: "Where do you provide service?",
      a: "Greater Richmond and Central Virginia, plus statewide and regional contracts. Equipment supply ships to the delivery location in the order.",
    },
  ],

  "courier-logistics": [
    {
      q: "How is courier pricing structured?",
      a: "Recurring routes are quoted per route or as a monthly fixed rate. Irregular runs are quoted per mile. Send the stops, schedule and volume, and the quote shows the rate for each.",
    },
    {
      q: "What does chain-of-custody sign-off include?",
      a: "Each pickup and delivery is timestamped and signed for, and the logs are available to the contracting office.",
    },
    {
      q: "Do you transport medical specimens?",
      a: "No. Courier service covers non-regulated documents, parcels, mail and administrative supplies.",
    },
  ],

  "custodial-services": [
    {
      q: "How is a custodial contract priced?",
      a: "As a monthly fixed price from the building type, square footage, the tasks and how often you need them. If the building needs a walk-through before pricing, we say so in the reply.",
    },
    {
      q: "How is quality checked?",
      a: "Each area has a written checklist, safety data sheets are kept on site, and a supervisor inspects the work. Issues are fixed and reported back to your facility contact.",
    },
    {
      q: "Do you handle event setups and resets?",
      a: "Yes. Pre- and post-event cleaning for meeting rooms, auditoriums and public spaces is quoted as a one-time service.",
    },
  ],

  "equipment-supply": [
    {
      q: "Do you supply ITAR- or EAR-controlled items?",
      a: "No. Equipment supply covers non-restricted items only. NSN and compliance requirements are confirmed against each solicitation before quoting.",
    },
    {
      q: "Can you quote by NSN or part number?",
      a: "Yes. Send the NSN, manufacturer part number or item description, with quantities and unit of issue.",
    },
    {
      q: "Do you support prime contractors' supply chains?",
      a: "Yes. Sourcing and fulfillment can deliver to the agency or into a prime contractor's supply chain.",
    },
  ],

  "cybersecurity-support": [
    {
      q: "What kind of cybersecurity work do you take on?",
      a: "Security-minded IT and computer-monitoring support, system and access hygiene, operational risk awareness and technical support, to the agency's own policies.",
    },
    {
      q: "Do you hold a clearance, CMMC or FedRAMP authorization?",
      a: "No. Work that requires a security clearance, CMMC certification or FedRAMP authorization is outside this scope.",
    },
    {
      q: "How is technical support priced?",
      a: "Hourly, per engagement or as a monthly support rate, depending on users, devices and sites.",
    },
  ],

  services: [
    {
      q: `What does ${company.shortName} provide to government buyers?`,
      a: "Courier, messenger and scheduled logistics; custodial and janitorial facilities support; military, tactical and industrial equipment supply; and cybersecurity and technical monitoring support.",
    },
    {
      q: "How do agencies buy from you?",
      a: "Through micro-purchases on a P-Card, eVA Quick Quotes, purchase orders on Net 30 terms, and scheduled task orders.",
    },
    {
      q: "How fast can I get a price?",
      a: "Most Quick Quotes and micro-purchase estimates return within 24 business hours, in writing, with the capability statement.",
    },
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
