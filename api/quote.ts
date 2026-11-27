/**
 * POST /api/quote — the request-a-quote form handler (Vercel Function, Node runtime).
 *
 * - Validates with the same rules as the form (src/lib/quote-rules.ts).
 * - Rejects bots with a honeypot field and a minimum fill time, no CAPTCHA.
 * - Rate-limits per IP: Upstash Redis when configured (durable across instances),
 *   otherwise an in-memory window per function instance.
 * - Sends two emails through Resend: the request to the company, an auto-reply to the sender.
 * - Stores nothing. The request lives only in the two emails.
 *
 * Env: RESEND_API_KEY, QUOTE_FROM_EMAIL, QUOTE_TO_EMAIL (optional, defaults to the company email on its domain),
 *      UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN (optional).
 */
import { company } from "../src/config/company.js";
import { validateFields, validateFile, FIELD_LABELS, categoryLabel, type QuoteFields, type Errors } from "../src/lib/quote-rules.js";
import { email as companyEmail } from "../src/lib/facts.js";

export const config = { maxDuration: 15 };

const RATE_LIMIT = 5; // requests
const RATE_WINDOW_S = 600; // per 10 minutes
const MIN_FILL_MS = 3000; // faster than this is a bot

const memoryHits = new Map<string, number[]>();

function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] || req.headers.get("x-real-ip") || "unknown").trim();
}

async function rateLimited(ip: string): Promise<boolean> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    try {
      const key = `rfq:${ip}`;
      const res = await fetch(`${url}/pipeline`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify([["INCR", key], ["EXPIRE", key, String(RATE_WINDOW_S), "NX"]]),
      });
      const data = (await res.json()) as { result: number }[];
      return Number(data?.[0]?.result ?? 0) > RATE_LIMIT;
    } catch {
      // fall through to memory limiter
    }
  }
  const now = Date.now();
  const hits = (memoryHits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_S * 1000);
  hits.push(now);
  memoryHits.set(ip, hits);
  return hits.length > RATE_LIMIT;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

function wantsJson(req: Request) {
  return (req.headers.get("accept") || "").includes("application/json");
}

function reply(req: Request, status: number, body: { ok: boolean; message?: string; errors?: Errors }) {
  if (wantsJson(req)) {
    return new Response(JSON.stringify(body), {
      status,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
  }
  // No-JS fallback: redirect back to a page
  const to = body.ok ? "/request-a-quote/sent" : "/request-a-quote?error=1";
  return new Response(null, { status: 303, headers: { Location: to } });
}

async function sendEmail(payload: Record<string, unknown>): Promise<boolean> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) console.error("Resend error", res.status, await res.text().catch(() => ""));
  return res.ok;
}

export async function POST(req: Request): Promise<Response> {
  const ip = clientIp(req);

  let fd: FormData;
  try {
    fd = await req.formData();
  } catch {
    return reply(req, 400, { ok: false, message: "The request could not be read. If you attached a file, check that it is under 4 MB." });
  }

  // Honeypot and timing: pretend success so bots learn nothing
  const honeypot = String(fd.get("website") ?? "");
  const startedAt = Number(fd.get("startedAt") ?? 0);
  if (honeypot || (startedAt > 0 && Date.now() - startedAt < MIN_FILL_MS)) {
    return reply(req, 200, { ok: true });
  }

  if (await rateLimited(ip)) {
    return reply(req, 429, { ok: false, message: "Too many requests from this connection. Please wait a few minutes and try again." });
  }

  const s = (k: string) => String(fd.get(k) ?? "").trim();
  const fields: QuoteFields = {
    name: s("name"), organization: s("organization"), email: s("email"), phone: s("phone"),
    category: s("category"), needs: s("needs"), quantity: s("quantity"), location: s("location"),
    neededBy: s("neededBy"), reference: s("reference"),
  };
  const errors = validateFields(fields);
  const file = fd.get("file");
  const upload = file instanceof File && file.size > 0 ? file : null;
  const fileError = validateFile(upload);
  if (fileError) errors.file = fileError;
  if (upload) {
    // Check the PDF signature, not just the extension
    const head = new Uint8Array(await upload.slice(0, 5).arrayBuffer());
    if (String.fromCharCode(...head) !== "%PDF-") errors.file = "Attach the RFQ as a PDF file.";
  }
  if (Object.keys(errors).length) return reply(req, 422, { ok: false, errors });

  const to = process.env.QUOTE_TO_EMAIL || companyEmail;
  const from = process.env.QUOTE_FROM_EMAIL;
  if (!process.env.RESEND_API_KEY || !from || !to) {
    console.error("Quote form is not configured: set RESEND_API_KEY, QUOTE_FROM_EMAIL and QUOTE_TO_EMAIL.");
    return reply(req, 503, { ok: false, message: "The quote form is not accepting requests right now. Please try again later." });
  }

  const catLabel = categoryLabel(fields.category) || "Supplies";
  const rows = (Object.keys(FIELD_LABELS) as (keyof typeof FIELD_LABELS)[])
    .filter((k) => k !== "file")
    .map((k) => [FIELD_LABELS[k], k === "category" ? catLabel : fields[k as keyof QuoteFields]] as const)
    .filter(([, v]) => v);

  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + (upload ? `\n\nAttachment: ${upload.name}` : "");
  const html = `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="color:#5C645F;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("")}</table>${upload ? `<p style="font-family:Arial,sans-serif;font-size:14px">Attachment: ${esc(upload.name)}</p>` : ""}`;

  const attachments = upload
    ? [{ filename: oneLine(upload.name).replace(/[^\w.\- ]/g, "_").slice(0, 120) || "rfq.pdf", content: Buffer.from(await upload.arrayBuffer()).toString("base64") }]
    : undefined;

  const subjectRef = fields.reference ? ` [${oneLine(fields.reference)}]` : "";
  const notified = await sendEmail({
    from,
    to: [to],
    reply_to: fields.email,
    subject: oneLine(`Quote request: ${catLabel}, ${fields.organization}${subjectRef}`).slice(0, 200),
    text,
    html,
    attachments,
  });
  if (!notified) {
    return reply(req, 502, { ok: false, message: "Your request was not sent because of a problem on our side. Please try again in a few minutes." });
  }

  // Auto-reply. A failure here does not fail the request: the company already has it.
  const contactLine = companyEmail
    ? `\nIf you need to add anything, reply to this email or write to ${companyEmail}.`
    : "\nIf you need to add anything, reply to this email.";
  await sendEmail({
    from,
    to: [fields.email],
    ...(companyEmail ? { reply_to: companyEmail } : {}),
    subject: `We received your quote request — ${company.legalName}`,
    text: `Hello ${oneLine(fields.name)},\n\nThank you. We received your quote request for ${catLabel.toLowerCase()} and will send a written quote within one business day.${contactLine}\n\nWhat you sent:\n\n${text}\n\n${company.legalName}`,
  }).catch(() => false);

  return reply(req, 200, { ok: true });
}
