import type { APIRoute } from "astro";
import { company } from "../config/company";
import { has, siteUrl, locationLine, statusLines, capabilityHref, email, phone, pscCodes, nigpCodes } from "../lib/facts";
import { categories } from "../data/supplies";
import { routes } from "../lib/routes";
import { faqs } from "../data/faq";

export const GET: APIRoute = () => {
  const u = (p: string) => `${siteUrl}${p}`;
  const id = company.identifiers;
  const lines: string[] = [
    `# ${company.legalName}`,
    "",
    `> ${company.legalName} is a Virginia small business, formed in ${company.formedYear}, that supplies maintenance and facility products to federal, state and local government buyers: hardware and fasteners, safety gear and PPE, workwear and uniforms, and janitorial and paper supplies. Written quotes within one business day.`,
    "",
    "## Supply categories",
    "",
    ...categories.map((c) => `- [${c.name}](${u(`/supplies/${c.slug}`)}): ${c.summary} NAICS ${c.naics.join(", ")}.`),
    "",
    "All items are sourced through authorized distributors. Manufacturer and part documentation is provided on request.",
    "",
    "## Service area",
    "",
    "- Delivery to government buyers in Virginia and across the United States",
    "",
    "## Vendor data",
    "",
    `- Legal name: ${company.legalName}`,
  ];
  if (id.uei.show && has(id.uei.value)) lines.push(`- UEI: ${id.uei.value}`);
  if (id.cage.show && has(id.cage.value)) lines.push(`- CAGE: ${id.cage.value}`);
  if (id.eva.show && has(id.eva.value)) lines.push(`- eVA vendor ID: ${id.eva.value}`);
  for (const n of company.naics) lines.push(`- NAICS ${n.code}: ${n.label}${n.primary ? " (primary)" : ""}`);
  for (const n of pscCodes) lines.push(`- PSC ${n.code}: ${n.label}`);
  for (const n of nigpCodes) lines.push(`- NIGP ${n.code}: ${n.label}`);
  for (const s of statusLines()) lines.push(`- Status: ${s}`);
  if (company.acceptsPurchaseCards) lines.push("- Payment: government purchase cards accepted");
  if (has(locationLine)) lines.push(`- Location: ${locationLine}`);
  if (email) lines.push(`- Email: ${email}`);
  if (phone) lines.push(`- Phone: ${phone}`);
  lines.push("", "## Request a quote", "", `- [Request a quote](${u("/request-a-quote")}): send items, specs, sizes or part numbers; written quote within one business day.`);
  if (capabilityHref) lines.push(`- [Capability statement (PDF)](${u(capabilityHref)})`);
  lines.push("", "## Common questions", "");
  for (const f of [...faqs["government-buyers"], ...faqs["supplies"]]) lines.push(`### ${f.q}`, "", f.a, "");
  lines.push("## Pages", "");
  for (const r of routes) lines.push(`- [${r.title}](${u(r.path)})`);
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
