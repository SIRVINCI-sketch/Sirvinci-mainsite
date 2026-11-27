/**
 * Project brief validation, shared by the API route (authoritative) and the
 * contact form (for instant feedback). Messages are written for the person
 * filling in the form.
 */

export type BriefInput = {
  name: string;
  email: string;
  company?: string;
  need?: string;
  context: string;
  timeline?: string;
  source?: string;
};

export type FieldErrors = Partial<Record<string, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const LIMITS = {
  name: 120,
  email: 254,
  company: 160,
  need: 80,
  context: 5000,
  timeline: 200,
  source: 200,
} as const;

export const messages = {
  name: "Tell us what to call you.",
  email: "Check the email address and try again.",
  contextShort: "Add a little more context so we can understand what you need.",
  tooLong: "This is longer than we can accept. Please shorten it.",
} as const;

function str(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

export function validateEnquiry(raw: unknown): { ok: true; data: BriefInput } | { ok: false; errors: FieldErrors } {
  const body = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const errors: FieldErrors = {};

  const name = str(body.name);
  const email = str(body.email);
  const context = str(body.context);

  if (!name) errors.name = messages.name;
  else if (name.length > LIMITS.name) errors.name = messages.tooLong;

  if (!email || !EMAIL_RE.test(email) || email.length > LIMITS.email) errors.email = messages.email;

  if (context.length < 20) errors.context = messages.contextShort;
  else if (context.length > LIMITS.context) errors.context = messages.tooLong;

  const optional = (key: "company" | "need" | "timeline" | "source") => {
    const v = str(body[key]);
    if (v.length > LIMITS[key]) errors[key] = messages.tooLong;
    return v || undefined;
  };

  const data: BriefInput = {
    name,
    email,
    context,
    company: optional("company"),
    need: optional("need"),
    timeline: optional("timeline"),
    source: optional("source"),
  };

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, data };
}
