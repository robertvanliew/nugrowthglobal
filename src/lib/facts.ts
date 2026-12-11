import { company } from "../config/company.js";

/** True only for a real value: not empty, not a {{PLACEHOLDER}}, not "pending". */
export function has(value: string | undefined | null): value is string {
  if (!value) return false;
  const v = value.trim();
  if (!v) return false;
  if (/\{\{.*\}\}/.test(v)) return false;
  if (/^(pending|tbd|tba|n\/a|xx+)$/i.test(v)) return false;
  return true;
}

/**
 * Absolute site URL for canonicals, sitemap and schema.
 * Order: company.domain, then SITE_URL at build time, then Vercel's production domain.
 */
const env = typeof process !== "undefined" ? process.env : ({} as Record<string, string | undefined>);
const rawHost = [company.domain, env.SITE_URL, env.VERCEL_PROJECT_PRODUCTION_URL].find((v) => has(v)) ?? "";
export const siteUrl = rawHost ? `https://${rawHost.replace(/^https?:\/\//, "").replace(/\/$/, "")}` : "";

export const sameAs = Object.values(company.profiles).filter((v) => has(v) && /^https:\/\//.test(v));

/** The only email ever shown: must be on the company domain. */
export const email =
  has(company.email) && has(company.domain) && company.email.toLowerCase().endsWith(`@${company.domain.toLowerCase()}`)
    ? company.email
    : "";
export const phone = has(company.phone) ? company.phone : "";
export const telHref = phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : "";
export const contactName = has(company.contact.name) ? company.contact.name : "";
export const siteHost = has(company.domain) ? company.domain : "";

/** PSC and NIGP render only after Keith verifies them. */
export const pscCodes = company.codesVerified ? company.psc : [];
export const nigpCodes = company.codesVerified ? company.nigp : [];
export const naicsLabel = (code: string) => company.naics.find((n) => n.code === code)?.label ?? "";
export const pscLabel = (code: string) => company.psc.find((n) => n.code === code)?.label ?? "";
export const nigpLabel = (code: string) => company.nigp.find((n) => n.code === code)?.label ?? "";
export const unspscCodes = company.codesVerified ? company.unspsc : [];
export const unspscLabel = (code: string) => company.unspsc.find((n) => n.code === code)?.label ?? "";
/** NIGP codes marked primary in the config (shown in the vendor block); the rest appear in the code tables */
export const primaryNigp = nigpCodes.filter((n) => n.primary);

export const primaryNaics = company.naics.find((n) => n.primary) ?? company.naics[0];
export const otherNaics = company.naics.filter((n) => n !== primaryNaics);

export const locationLine = has(company.location.city)
  ? `${company.location.city}, ${company.location.state}${has(company.location.zip) ? ` ${company.location.zip}` : ""}`
  : "";

export const capabilityHref = company.capabilityStatement.available ? company.capabilityStatement.path : "";

export interface DataRow {
  label: string;
  value: string;
  /** Secondary text set in sans after the mono value */
  note?: string;
  /** Mono value with a copy control */
  copy?: boolean;
  /** Render value in sans instead of mono */
  plain?: boolean;
}

/** Status lines, each only when its flag is true. */
export function statusLines(): string[] {
  const r = company.registrations;
  const lines: string[] = [];
  if (r.swamCertified && r.microCertified) lines.push("Virginia SWaM-certified micro business");
  else if (r.swamCertified) lines.push("Virginia SWaM-certified small business");
  else if (r.minorityOwned) lines.push("Minority-owned Virginia small business");
  if (r.samActive) lines.push("Active registration in SAM.gov");
  if (r.evaRegistered && !(company.identifiers.eva.show && has(company.identifiers.eva.value))) lines.push("Registered vendor in eVA");
  if (r.veteranOwned) lines.push("Veteran-owned small business");
  return lines;
}

const payments = [
  company.acceptsPurchaseCards && "Government purchase card (P-Card)",
  company.acceptsACH && "ACH",
  company.acceptsNet30PO && "purchase order (Net 30)",
].filter(Boolean) as string[];
/** "A, B and C" */
export const paymentLine = payments.length > 1 ? `${payments.slice(0, -1).join(", ")} and ${payments.at(-1)}` : (payments[0] ?? "");

/** Rows of the Vendor Data Block. Every row is flag- or value-driven. */
export function vendorRows(): DataRow[] {
  const id = company.identifiers;
  const rows: DataRow[] = [{ label: "Legal name", value: company.legalName, plain: true }];
  if (id.uei.show && has(id.uei.value)) rows.push({ label: "UEI", value: id.uei.value, copy: true });
  if (id.cage.show && has(id.cage.value)) rows.push({ label: "CAGE", value: id.cage.value, copy: true });
  if (has(company.vaSccId)) rows.push({ label: "VA SCC ID", value: company.vaSccId, copy: true });
  if (id.eva.show && has(id.eva.value)) rows.push({ label: "eVA supplier ID", value: id.eva.value, copy: true });
  if (!(id.uei.show && has(id.uei.value)) && company.inProgress.sam) rows.push({ label: "SAM.gov UEI / CAGE", value: company.inProgress.sam, plain: true });
  if (!company.registrations.swamCertified && company.inProgress.swam) rows.push({ label: "Virginia SWaM", value: company.inProgress.swam, plain: true });
  rows.push({ label: "Primary NAICS", value: primaryNaics.code, note: primaryNaics.label, copy: true });
  if (otherNaics.length) rows.push({ label: "Also NAICS", value: otherNaics.map((n) => n.code).join(" · ") });
  if (pscCodes.length) rows.push({ label: "PSC", value: pscCodes.map((n) => n.code).join(" · ") });
  if (primaryNigp.length) rows.push({ label: "Primary NIGP", value: primaryNigp.map((n) => n.code).join(" · ") });
  for (const s of statusLines()) rows.push({ label: "Status", value: s, plain: true });
  if (paymentLine) rows.push({ label: "Payment", value: paymentLine, plain: true });
  rows.push({ label: "EIN and W-9", value: "Provided on request", plain: true });
  if (has(locationLine)) rows.push({ label: "Location", value: locationLine, plain: true });
  rows.push({ label: "Formed", value: String(company.formedYear) });
  return rows;
}

/** Clean URL path for a page: "/services/custodial-services.html" -> "/services/custodial-services", "/index.html" -> "/" */
export const cleanPath = (pathname: string) =>
  pathname.replace(/\.html$/, "").replace(/\/index$/, "").replace(/\/$/, "") || "/";
