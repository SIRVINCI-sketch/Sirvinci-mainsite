import "server-only";
import type { BriefInput } from "./enquiry";

/**
 * Enquiry delivery through Formspree (https://formspree.io), a hosted
 * form-to-email service. Formspree emails each submission to the address set
 * on the form in its dashboard and keeps a copy in the Formspree inbox.
 *
 * Configuration (server-side only, never sent to the browser):
 *   FORMSPREE_FORM_ID   required, e.g. "xyzabcde" from https://formspree.io/f/xyzabcde
 */

export type SendResult =
  | { ok: true }
  | { ok: false; reason: "not_configured" | "provider_error" | "rate_limited"; detail?: string };

const ID = /^[A-Za-z0-9]{6,20}$/;

export function formId(): string | undefined {
  const id = process.env.FORMSPREE_FORM_ID?.trim();
  return id && ID.test(id) ? id : undefined;
}

export async function sendEnquiry(input: BriefInput): Promise<SendResult> {
  const id = formId();
  if (!id) return { ok: false, reason: "not_configured" };

  const body = new URLSearchParams();
  // Formspree special fields: `email` sets Reply-To, `subject` sets the subject line.
  body.set("subject", briefSubject(input));
  body.set("name", input.name);
  body.set("email", input.email);
  if (input.company) body.set("company", input.company);
  if (input.need) body.set("need", input.need);
  body.set("message", input.context);
  if (input.timeline) body.set("timeline", input.timeline);
  if (input.source) body.set("heard_via", input.source);

  let res: Response;
  try {
    res = await fetch(`https://formspree.io/f/${id}`, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/x-www-form-urlencoded" },
      body,
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
  } catch (err) {
    return { ok: false, reason: "provider_error", detail: err instanceof Error ? err.message : "Network error" };
  }

  let data: { ok?: boolean; errors?: { message?: string; code?: string }[]; error?: string } | null = null;
  try {
    data = await res.json();
  } catch {}

  // Success only on a 2xx response that reports no errors.
  if (res.ok && !data?.errors?.length && !data?.error && data?.ok !== false) {
    return { ok: true };
  }
  if (res.status === 429) return { ok: false, reason: "rate_limited", detail: "Formspree rate limit" };
  const detail = data?.errors?.map((e) => [e.code, e.message].filter(Boolean).join(": ")).join("; ") || data?.error || `HTTP ${res.status}`;
  return { ok: false, reason: "provider_error", detail };
}

function briefSubject(b: BriefInput) {
  return `New project brief: ${b.name}${b.company ? ` · ${b.company}` : ""}${b.need ? ` (${b.need})` : ""}`;
}
