/** Shared by the form (client-side validation) and api/quote.ts (server-side validation). */

/**
 * Vercel functions accept request bodies up to 4.5 MB, so attachments are capped at 4 MB.
 * Raising this to the brief's 10 MB needs direct-to-storage uploads (e.g. Vercel Blob client uploads).
 */
export const MAX_FILE_BYTES = 4 * 1024 * 1024;
export const MAX_FILE_LABEL = "4 MB";

/** Quote categories: the four capability pillars plus "other" */
export const QUOTE_CATEGORIES: { value: string; label: string }[] = [
  { value: "courier-logistics", label: "Courier, messenger and scheduled logistics" },
  { value: "custodial-services", label: "Custodial and janitorial facilities support" },
  { value: "equipment-supply", label: "Military, tactical and industrial equipment supply" },
  { value: "cybersecurity-support", label: "Cybersecurity and technical monitoring support" },
  { value: "other", label: "Other" },
];
export const categoryLabel = (v: string) => QUOTE_CATEGORIES.find((c) => c.value === v)?.label ?? "";

export interface QuoteFields {
  name: string;
  organization: string;
  email: string;
  phone: string;
  category: string;
  needs: string;
  quantity: string;
  location: string;
  neededBy: string;
  reference: string;
}

export const FIELD_LABELS: Record<keyof QuoteFields | "file", string> = {
  name: "Name",
  organization: "Agency or organization",
  email: "Email",
  phone: "Phone",
  category: "Category",
  needs: "What is needed",
  quantity: "Volume, route schedule or square footage",
  location: "Service location",
  neededBy: "Needed by",
  reference: "Solicitation or reference number",
  file: "RFQ document",
};

const LIMITS: Record<keyof QuoteFields, number> = {
  name: 120,
  organization: 160,
  email: 200,
  phone: 40,
  category: 30,
  needs: 5000,
  quantity: 200,
  location: 200,
  neededBy: 20,
  reference: 120,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type Errors = Partial<Record<keyof QuoteFields | "file", string>>;

export function validateFields(f: QuoteFields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Enter your name.";
  if (!f.organization.trim()) e.organization = "Enter your agency or organization.";
  if (!f.email.trim()) e.email = "Enter your email address so we can send the quote.";
  else if (!EMAIL_RE.test(f.email.trim())) e.email = "Enter an email address in the format name@agency.gov.";
  if (f.phone.trim() && !/^[\d\s()+.\-x]{7,}$/i.test(f.phone.trim())) e.phone = "Enter a phone number using digits, spaces or dashes, or leave it blank.";
  if (!QUOTE_CATEGORIES.some((c) => c.value === f.category)) e.category = "Choose the service, or Other.";
  if (!f.needs.trim()) e.needs = "Describe what you need: the scope, frequency, or item and NSN specifications.";
  if (!f.location.trim()) e.location = "Enter the service location (city and state is enough).";
  if (f.neededBy.trim() && !/^\d{4}-\d{2}-\d{2}$/.test(f.neededBy.trim())) e.neededBy = "Enter the date as YYYY-MM-DD, or leave it blank.";
  for (const key of Object.keys(LIMITS) as (keyof QuoteFields)[]) {
    if (!e[key] && f[key].length > LIMITS[key]) {
      e[key] = `Keep this under ${LIMITS[key].toLocaleString("en-US")} characters.`;
    }
  }
  return e;
}

export function validateFile(file: { name: string; size: number; type: string } | null): string | undefined {
  if (!file || file.size === 0) return undefined;
  const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name);
  if (!isPdf) return "Attach the RFQ as a PDF file.";
  if (file.size > MAX_FILE_BYTES) return `The file is larger than ${MAX_FILE_LABEL}. Attach a smaller PDF or email it to us after you submit.`;
  return undefined;
}
