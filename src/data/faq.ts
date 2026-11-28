import { company } from "../config/company";

export interface Faq {
  q: string;
  a: string;
}

const naicsList = company.naics.map((n) => `${n.code} (${n.label})`).join(", ");
const payment = [company.acceptsPurchaseCards && "government purchase cards", company.acceptsACH && "ACH"].filter(Boolean).join(" and ");

/** Every answer states only confirmed facts. Flag-dependent answers appear only when the flag is true. */
export const faqs: Record<string, Faq[]> = {
  "government-buyers": [
    {
      q: `How do I request a quote from ${company.legalName}?`,
      a: "Use the quote form on this site. Choose the service, send your scope, route schedule, statement of work or square footage, and attach the RFQ as a PDF. You get a written quote within one business day.",
    },
    {
      q: "How is pricing quoted?",
      a: "Courier and delivery work is quoted per route, per mile or as a monthly fixed rate. Custodial work is quoted as a monthly fixed price from square footage, tasks and frequency.",
    },
    ...(payment ? [{ q: "How can agencies pay?", a: `${company.legalName} accepts ${payment}.` }] : []),
    {
      q: `What NAICS codes does ${company.shortName} use?`,
      a: `${naicsList}. The primary code is ${company.naics.find((n) => n.primary)?.code}.`,
    },
    {
      q: "Where do you provide service?",
      a: "Greater Richmond and Central Virginia, plus statewide and regional contracts.",
    },
    {
      q: "Can I get your EIN and W-9?",
      a: "Yes. The EIN and a signed W-9 are provided on request. Ask in your quote request or by email.",
    },
    {
      q: `Is ${company.shortName} a small business?`,
      a: `Yes. ${company.legalName} is a minority-owned Virginia small business formed in ${company.formedYear}${company.registrations.evaRegistered ? " and a registered vendor in eVA" : ""}.`,
    },
  ],

  "courier-logistics": [
    {
      q: "How is courier pricing structured?",
      a: "Recurring routes are quoted per route or as a monthly fixed rate. Irregular runs are quoted per mile. Send the stops, schedule and volume, and the quote shows the rate for each.",
    },
    {
      q: "Do you provide proof of delivery?",
      a: "Yes. Each stop is logged with pickup and delivery times and a recipient confirmation, and the logs are available to the contracting office.",
    },
    {
      q: "Can routes run on a fixed daily schedule?",
      a: "Yes. Scheduled routes run on the days and time windows set in the contract, such as a morning and afternoon inter-office run.",
    },
  ],

  "messenger-delivery": [
    {
      q: "Can we order a single same-day delivery?",
      a: "Yes. Single runs can be ordered and paid by government purchase card under the micro-purchase threshold.",
    },
    {
      q: "Can we set up a blanket purchase agreement?",
      a: "Yes. A BPA sets fixed rates for recurring call orders, so each delivery can be ordered without a new quote.",
    },
    {
      q: "Do you deliver outside Central Virginia?",
      a: "Yes, for regional and statewide runs. Send the origin, destination and time window and the run is quoted per mile.",
    },
  ],

  "custodial-services": [
    {
      q: "How is a custodial contract priced?",
      a: "As a monthly fixed price from the building type, square footage, the tasks and how often you need them. If the building needs a walk-through before pricing, we say so in the reply.",
    },
    {
      q: "How is quality checked?",
      a: "Each area has a written checklist, and a supervisor inspects the work. Issues are fixed and reported back to your facility contact.",
    },
    {
      q: "Can you provide day porter coverage?",
      a: "Yes. Day porters cover restrooms, lobbies, spills and high-touch points during business hours.",
    },
  ],

  services: [
    {
      q: `What services does ${company.shortName} provide to government buyers?`,
      a: "Scheduled courier and medical supply logistics, local messenger and same-day delivery, and commercial and government custodial services.",
    },
    {
      q: "Where do you work?",
      a: "Greater Richmond and Central Virginia, plus statewide and regional contracts.",
    },
    {
      q: "How fast can I get a price?",
      a: "Within one business day, in writing, along with the capability statement and registration details.",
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
