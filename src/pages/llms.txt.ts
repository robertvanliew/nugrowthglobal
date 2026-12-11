import type { APIRoute } from "astro";
import { company } from "../config/company";
import { has, siteUrl, locationLine, statusLines, capabilityHref, email, phone, contactName, pscCodes, nigpCodes, paymentLine } from "../lib/facts";
import { services } from "../data/services";
import { routes } from "../lib/routes";
import { faqs } from "../data/faq";

export const GET: APIRoute = () => {
  const u = (p: string) => `${siteUrl}${p}`;
  const id = company.identifiers;
  const lines: string[] = [
    `# ${company.legalName}`,
    "",
    `> ${company.legalName} is a Virginia-based small business, formed in ${company.formedYear} and based in Glen Allen, VA, that serves federal, state and municipal agencies and prime contractors across four capabilities: courier, messenger and scheduled logistics; custodial and janitorial facilities support; military, tactical and industrial equipment supply (non-restricted items only); and cybersecurity and technical monitoring support. Most Quick Quotes and micro-purchase estimates return within 24 business hours.`,
    "",
    "## Services",
    "",
    ...services.map((s) => `- [${s.name}](${u(`/services/${s.slug}`)}): ${s.bullets.join("; ")}. NAICS ${s.naics.join(", ")}${s.nigp.length ? `; NIGP ${s.nigp.join(", ")}` : ""}${s.unspsc.length ? `; UNSPSC ${s.unspsc.join(", ")}` : ""}${s.psc.length ? `; PSC ${s.psc.join(", ")}` : ""}.${s.limits ? ` ${s.limits}` : ""} Pricing: ${s.pricing}`),
    "",
    "## Service area",
    "",
    `- ${company.serviceArea}`,
    "",
    "## Vendor data",
    "",
    `- Legal name: ${company.legalName}`,
  ];
  if (id.uei.show && has(id.uei.value)) lines.push(`- UEI: ${id.uei.value}`);
  if (id.cage.show && has(id.cage.value)) lines.push(`- CAGE: ${id.cage.value}`);
  if (has(company.vaSccId)) lines.push(`- Virginia SCC ID: ${company.vaSccId}`);
  if (id.eva.show && has(id.eva.value)) lines.push(`- Virginia eVA supplier ID: ${id.eva.value}`);
  for (const n of company.naics) lines.push(`- NAICS ${n.code}: ${n.label}${n.primary ? " (primary)" : ""}`);
  for (const n of pscCodes) lines.push(`- PSC ${n.code}: ${n.label}`);
  for (const n of nigpCodes) lines.push(`- NIGP ${n.code}${n.label ? `: ${n.label}` : ""}`);
  for (const n of company.unspsc) lines.push(`- UNSPSC ${n.code}: ${n.label}`);
  if (company.inProgress.sam) lines.push(`- SAM.gov UEI / CAGE: ${company.inProgress.sam}`);
  if (company.inProgress.swam) lines.push(`- Virginia SWaM: ${company.inProgress.swam}`);
  for (const s of statusLines()) lines.push(`- Status: ${s}`);
  if (paymentLine) lines.push(`- Payment: ${paymentLine}`);
  lines.push("- EIN and W-9: provided on request");
  if (has(locationLine)) lines.push(`- Location: ${locationLine}`);
  if (contactName) lines.push(`- Contact: ${contactName}${has(company.contact.title) ? `, ${company.contact.title}` : ""}`);
  if (email) lines.push(`- Email: ${email}`);
  if (phone) lines.push(`- Phone: ${phone}`);
  lines.push("", "## Request a quote", "", `- [Request a quote](${u("/request-a-quote")}): send the service location or route, the scope, frequency or item and NSN details, and the target start date; most quotes within 24 business hours.`);
  if (capabilityHref) lines.push(`- [Capability statement (PDF)](${u(capabilityHref)})`);
  lines.push("", "## Common questions", "");
  for (const f of [...faqs["government-buyers"], ...faqs["services"]]) lines.push(`### ${f.q}`, "", f.a, "");
  lines.push("## Pages", "");
  for (const r of routes) lines.push(`- [${r.title}](${u(r.path)})`);
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
