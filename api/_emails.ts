/**
 * Branded HTML emails for the quote form (internal notification + buyer auto-reply).
 * Email clients ignore web fonts, SVG and most CSS, so these use table layout, inline styles,
 * email-safe font stacks and a hosted PNG logo. Every buyer-entered value is escaped.
 * (Underscore prefix: Vercel does not expose this file as its own endpoint.)
 */

const NAVY = "#1A2D4D";
const NAVY_MUTED = "#B8C2D4";
const GOLD = "#C6A24E";
const GOLD_INK = "#7A5F1E";
const PAPER = "#F7F6F2";
const INK = "#1A1F29";
const MUTED = "#5A6270";
const LINE = "#DCD9D0";

const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO = "'SFMono-Regular', Menlo, Consolas, 'Liberation Mono', monospace";

export interface EmailContext {
  siteUrl: string;
  legalName: string;
  companyEmail: string;
  ref: string;
  receivedAt: Date;
  respondBy: Date;
  categoryLabel: string;
  /** Label/value rows in display order (already filtered to non-empty) */
  rows: [string, string][];
  buyerName: string;
  buyerEmail: string;
  organization: string;
  attachmentName?: string;
}

export const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** "Custodial services" -> "custodial services" (lowercase only the first letter, keep acronyms) */
export const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** "2026-12-08" -> "Tue, Dec 8, 2026"; anything else is returned unchanged */
export function prettyDate(v: string): string {
  const m = /^(d{4})-(d{2})-(d{2})$/.exec(v.trim());
  if (!m) return v;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], 12));
  return new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "short", month: "short", day: "numeric", year: "numeric" }).format(d);
}

const fmtET = (d: Date, withTime = true) =>
  new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    ...(withTime ? { hour: "numeric", minute: "2-digit", timeZoneName: "short" } : {}),
  }).format(d);

/** Next business day (Mon to Fri) after the given moment, in Eastern time. Federal holidays not excluded. */
export function nextBusinessDay(from: Date): Date {
  const d = new Date(from.getTime());
  do {
    d.setUTCDate(d.getUTCDate() + 1);
    const wd = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short" }).format(d);
    if (wd !== "Sat" && wd !== "Sun") return d;
  } while (true);
}

/** Reference like NG-261127-4F2A */
export function quoteRef(now: Date): string {
  const p = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", year: "2-digit", month: "2-digit", day: "2-digit" })
    .formatToParts(now)
    .reduce<Record<string, string>>((a, x) => ((a[x.type] = x.value), a), {});
  const rand = Array.from(crypto.getRandomValues(new Uint8Array(2)), (b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
  return `NG-${p.year}${p.month}${p.day}-${rand}`;
}

/* ---------- shared building blocks ---------- */

function shell(opts: { preheader: string; body: string; ctx: EmailContext }): string {
  const { preheader, body, ctx } = opts;
  const logo = `${ctx.siteUrl}/email/logo-on-navy.png`;
  return `<!doctype html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${esc(ctx.legalName)}</title>
<style>
  @media (max-width: 620px) {
    .container { width: 100% !important; }
    .px { padding-left: 24px !important; padding-right: 24px !important; }
    .stack td.k { display: block !important; width: auto !important; padding-bottom: 2px !important; border-bottom: 0 !important; }
    .stack td.v { display: block !important; width: auto !important; padding-top: 0 !important; }
    .h1 { font-size: 28px !important; }
  }
  a { color: ${NAVY}; }
</style>
</head>
<body style="margin:0;padding:0;background:${PAPER};-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;mso-hide:all;">${esc(preheader)}&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${PAPER};">
  <tr><td align="center" style="padding:32px 12px;">
    <table role="presentation" class="container" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background:#FFFFFF;border:1px solid ${LINE};">
      <tr><td class="px" style="background:${NAVY};padding:28px 40px 26px;">
        <a href="${ctx.siteUrl}/" style="text-decoration:none;"><img src="${logo}" width="240" height="48" alt="${esc(ctx.legalName)}" style="display:block;border:0;width:240px;height:48px;"></a>
      </td></tr>
      <tr><td style="background:${GOLD};height:3px;line-height:3px;font-size:0;">&nbsp;</td></tr>
      ${body}
      <tr><td class="px" style="padding:28px 40px 32px;border-top:1px solid ${LINE};background:#FBFAF7;">
        <p style="margin:0 0 6px;font:600 13px/1.5 ${SANS};color:${INK};">${esc(ctx.legalName)}</p>
        <p style="margin:0;font:400 13px/1.6 ${SANS};color:${MUTED};">Integrated facilities support, custodial operations, defense supply and technical logistics for public-sector buyers. Virginia-based small business.</p>
        <p style="margin:10px 0 0;font:400 13px/1.6 ${SANS};color:${MUTED};">
          <a href="${ctx.siteUrl}/" style="color:${NAVY};text-decoration:underline;">${esc(ctx.siteUrl.replace(/^https?:\/\//, ""))}</a>${ctx.companyEmail ? ` &nbsp;·&nbsp; <a href="mailto:${esc(ctx.companyEmail)}" style="color:${NAVY};text-decoration:underline;">${esc(ctx.companyEmail)}</a>` : ""}
        </p>
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}

/** Spec-sheet style label/value table */
function specTable(rows: [string, string][], opts: { monoLabels?: string[] } = {}): string {
  const mono = new Set(opts.monoLabels ?? []);
  return `<table role="presentation" class="stack" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid ${NAVY};">
${rows
  .map(
    ([k, v]) => `  <tr>
    <td class="k" valign="top" style="width:38%;padding:12px 16px 12px 0;border-bottom:1px solid ${LINE};font:500 13px/1.5 ${SANS};color:${MUTED};">${esc(k)}</td>
    <td class="v" valign="top" style="padding:12px 0;border-bottom:1px solid ${LINE};font:400 15px/1.55 ${mono.has(k) ? MONO : SANS};color:${INK};white-space:pre-wrap;">${esc(v)}</td>
  </tr>`,
  )
  .join("\n")}
</table>`;
}

function button(href: string, label: string): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
  <td style="background:${NAVY};border-radius:6px;">
    <a href="${href}" style="display:inline-block;padding:14px 26px;font:600 15px/1 ${SANS};color:#FFFFFF;text-decoration:none;border-radius:6px;">${esc(label)} &rarr;</a>
  </td></tr></table>`;
}

function refStrip(items: [string, string][]): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${PAPER};border:1px solid ${LINE};">
  <tr>
${items
  .map(
    ([k, v], i) => `    <td valign="top" style="padding:16px 18px;${i ? `border-left:1px solid ${LINE};` : ""}">
      <p style="margin:0 0 4px;font:500 12px/1.4 ${SANS};color:${MUTED};">${esc(k)}</p>
      <p style="margin:0;font:600 15px/1.35 ${i === 0 ? MONO : SANS};color:${NAVY};${i === 0 ? "white-space:nowrap;" : ""}">${esc(v)}</p>
    </td>`,
  )
  .join("\n")}
  </tr>
</table>`;
}

/* ---------- 1. Internal notification to Nugrowth ---------- */

export function notificationEmail(ctx: EmailContext) {
  const subject = `Quote request ${ctx.ref} · ${ctx.categoryLabel} · ${ctx.organization}`;
  const replyHref = `mailto:${encodeURIComponent(ctx.buyerEmail)}?subject=${encodeURIComponent(`Re: Your quote request ${ctx.ref} — ${ctx.legalName}`)}`;
  const body = `
      <tr><td class="px" style="padding:36px 40px 8px;">
        <p style="margin:0 0 10px;font:600 13px/1.4 ${SANS};color:${GOLD_INK};">New quote request</p>
        <h1 class="h1" style="margin:0;font:400 32px/1.15 ${SERIF};color:${NAVY};letter-spacing:-0.01em;">${esc(ctx.categoryLabel)} for ${esc(ctx.organization)}</h1>
      </td></tr>
      <tr><td class="px" style="padding:24px 40px 8px;">
        ${refStrip([
          ["Reference", ctx.ref],
          ["Received", fmtET(ctx.receivedAt)],
          ["Respond by", fmtET(ctx.respondBy, false)],
        ])}
      </td></tr>
      <tr><td class="px" style="padding:24px 40px 8px;">
        ${button(replyHref, `Reply to ${ctx.buyerName.split(" ")[0] || "the buyer"}`)}
        <p style="margin:12px 0 0;font:400 13px/1.6 ${SANS};color:${MUTED};">Or simply reply to this email. It goes straight to ${esc(ctx.buyerEmail)}.</p>
      </td></tr>
      <tr><td class="px" style="padding:28px 40px 8px;">
        <p style="margin:0 0 12px;font:400 20px/1.3 ${SERIF};color:${NAVY};">Request details</p>
        ${specTable(ctx.rows, { monoLabels: ["Solicitation or reference number"] })}
      </td></tr>
      ${
        ctx.attachmentName
          ? `<tr><td class="px" style="padding:16px 40px 0;">
        <p style="margin:0;padding:12px 16px;background:${PAPER};border:1px solid ${LINE};font:400 14px/1.5 ${SANS};color:${INK};">Attached: <strong style="font-weight:600;">${esc(ctx.attachmentName)}</strong></p>
      </td></tr>`
          : ""
      }
      <tr><td class="px" style="padding:24px 40px 36px;">
        <p style="margin:0;font:400 13px/1.6 ${SANS};color:${MUTED};">The buyer received an automatic confirmation with reference ${esc(ctx.ref)} and a quote turnaround of 24 business hours for most Quick Quotes.</p>
      </td></tr>`;

  const text = [
    `NEW QUOTE REQUEST ${ctx.ref}`,
    `${ctx.categoryLabel} for ${ctx.organization}`,
    "",
    `Received:   ${fmtET(ctx.receivedAt)}`,
    `Respond by: ${fmtET(ctx.respondBy, false)}`,
    "",
    ...ctx.rows.map(([k, v]) => `${k}: ${v}`),
    ...(ctx.attachmentName ? ["", `Attached: ${ctx.attachmentName}`] : []),
    "",
    `Reply to this email to answer ${ctx.buyerEmail} directly.`,
  ].join("\n");

  return { subject, html: shell({ preheader: `${ctx.ref} · Respond by ${fmtET(ctx.respondBy, false)} · ${ctx.buyerEmail}`, body, ctx }), text };
}

/* ---------- 2. Auto-reply to the buyer ---------- */

export function confirmationEmail(ctx: EmailContext) {
  const subject = `We received your quote request ${ctx.ref} — ${ctx.legalName}`;
  const first = ctx.buyerName.trim().split(/\s+/)[0] ?? "";
  const steps: [string, string][] = [
    ["Received", "Your request is logged under the reference above."],
    ["Written quote", `Pricing per route, per mile or monthly, with our capability statement and registration details, by ${fmtET(ctx.respondBy, false)}.`],
    ["Questions first", "If anything in the request is unclear, we ask before we price it."],
  ];
  const body = `
      <tr><td class="px" style="padding:40px 40px 8px;">
        <p style="margin:0 0 10px;font:600 13px/1.4 ${SANS};color:${GOLD_INK};">Request received</p>
        <h1 class="h1" style="margin:0;font:400 34px/1.15 ${SERIF};color:${NAVY};letter-spacing:-0.01em;">Thank you${first ? `, ${esc(first)}` : ""}. Your written quote is on its way.</h1>
        <p style="margin:18px 0 0;font:400 16px/1.65 ${SANS};color:${INK};">We received your request for ${esc(lowerFirst(ctx.categoryLabel))} and will send a written quote, most within 24 business hours.</p>
      </td></tr>
      <tr><td class="px" style="padding:28px 40px 8px;">
        ${refStrip([
          ["Your reference", ctx.ref],
          ["Category", ctx.categoryLabel],
          ["Quote by", fmtET(ctx.respondBy, false)],
        ])}
      </td></tr>
      <tr><td class="px" style="padding:32px 40px 8px;">
        <p style="margin:0 0 14px;font:400 20px/1.3 ${SERIF};color:${NAVY};">What happens next</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid ${NAVY};">
${steps
  .map(
    ([t, d], i) => `          <tr>
            <td valign="top" style="width:44px;padding:14px 0;border-bottom:1px solid ${LINE};">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" valign="middle" style="width:26px;height:26px;border:1px solid ${GOLD};border-radius:13px;font:500 12px/1 ${MONO};color:${NAVY};">${i + 1}</td></tr></table>
            </td>
            <td valign="top" style="padding:14px 0;border-bottom:1px solid ${LINE};">
              <p style="margin:0 0 2px;font:600 15px/1.4 ${SANS};color:${INK};">${esc(t)}</p>
              <p style="margin:0;font:400 14px/1.55 ${SANS};color:${MUTED};">${esc(d)}</p>
            </td>
          </tr>`,
  )
  .join("\n")}
        </table>
      </td></tr>
      <tr><td class="px" style="padding:32px 40px 8px;">
        <p style="margin:0 0 12px;font:400 20px/1.3 ${SERIF};color:${NAVY};">Your request</p>
        ${specTable(ctx.rows.filter(([k]) => k !== "Email"), { monoLabels: ["Solicitation or reference number"] })}
        ${ctx.attachmentName ? `<p style="margin:12px 0 0;font:400 13px/1.6 ${SANS};color:${MUTED};">Attachment received: ${esc(ctx.attachmentName)}</p>` : ""}
      </td></tr>
      <tr><td class="px" style="padding:28px 40px 40px;">
        <p style="margin:0 0 18px;font:400 15px/1.65 ${SANS};color:${INK};">Need to add a stop, a site or a detail? Reply to this email and quote <span style="font-family:${MONO};color:${NAVY};">${esc(ctx.ref)}</span>.</p>
        ${button(`${ctx.siteUrl}/government-buyers`, "View our vendor data")}
      </td></tr>`;

  const text = [
    `Thank you${first ? `, ${first}` : ""}. Your written quote is on its way.`,
    "",
    `We received your request for ${lowerFirst(ctx.categoryLabel)} and will send a written quote, most within 24 business hours.`,
    "",
    `Your reference: ${ctx.ref}`,
    `Quote by:       ${fmtET(ctx.respondBy, false)}`,
    "",
    "WHAT HAPPENS NEXT",
    ...steps.map(([t, d], i) => `${i + 1}. ${t}: ${d}`),
    "",
    "YOUR REQUEST",
    ...ctx.rows.filter(([k]) => k !== "Email").map(([k, v]) => `${k}: ${v}`),
    ...(ctx.attachmentName ? [`Attachment received: ${ctx.attachmentName}`] : []),
    "",
    `Need to add something? Reply to this email and quote ${ctx.ref}.`,
    "",
    ctx.legalName,
    "Integrated facilities support, custodial operations, defense supply and technical logistics for public-sector buyers. Virginia-based small business.",
    `${ctx.siteUrl}/government-buyers`,
  ].join("\n");

  return {
    subject,
    html: shell({ preheader: `Reference ${ctx.ref}. Written quote by ${fmtET(ctx.respondBy, false)}.`, body, ctx }),
    text,
  };
}
