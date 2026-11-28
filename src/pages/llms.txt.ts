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
    `> ${company.legalName} is a minority-owned Virginia small business, formed in ${company.formedYear} and based in Glen Allen, that provides courier logistics and facility support services to federal, state, local and healthcare agencies: scheduled route courier, pharmacy, clinic supply and administrative transport, same-day messenger delivery and commercial custodial services. Written quotes within one business day.`,
    "",
    "## Services",
    "",
    ...services.map((s) => `- [${s.name}](${u(`/services/${s.slug}`)}): ${s.bullets.join("; ")}. NAICS ${s.naics.join(", ")}; PSC ${s.psc.join(", ")}; NIGP ${s.nigp.join(", ")}. Pricing: ${s.pricing}`),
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
  if (id.eva.show && has(id.eva.value)) lines.push(`- eVA vendor ID: ${id.eva.value}`);
  for (const n of company.naics) lines.push(`- NAICS ${n.code}: ${n.label}${n.primary ? " (primary)" : ""}`);
  for (const n of pscCodes) lines.push(`- PSC ${n.code}: ${n.label}`);
  for (const n of nigpCodes) lines.push(`- NIGP ${n.code}: ${n.label}`);
  for (const s of statusLines()) lines.push(`- Status: ${s}`);
  if (paymentLine) lines.push(`- Payment: ${paymentLine} accepted`);
  lines.push("- EIN and W-9: provided on request");
  if (has(locationLine)) lines.push(`- Location: ${locationLine}`);
  if (contactName) lines.push(`- Contact: ${contactName}${has(company.contact.title) ? `, ${company.contact.title}` : ""}`);
  if (email) lines.push(`- Email: ${email}`);
  if (phone) lines.push(`- Phone: ${phone}`);
  lines.push("", "## Request a quote", "", `- [Request a quote](${u("/request-a-quote")}): send the route schedule, statement of work, square footage or solicitation number; written quote within one business day.`);
  if (capabilityHref) lines.push(`- [Capability statement (PDF)](${u(capabilityHref)})`);
  lines.push("", "## Common questions", "");
  for (const f of [...faqs["government-buyers"], ...faqs["services"]]) lines.push(`### ${f.q}`, "", f.a, "");
  lines.push("## Pages", "");
  for (const r of routes) lines.push(`- [${r.title}](${u(r.path)})`);
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
