import { NextResponse } from "next/server";
import { validateEnquiry } from "@/lib/enquiry";
import { sendEnquiry } from "@/lib/email";
import { rateLimit } from "@/lib/rate-limit";
import { site } from "@/content/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Receives project briefs and emails them to the studio through Formspree.
 * Responds { ok: true } only after Formspree has accepted
 * the message. Every other outcome is an error the visitor can act on.
 */
export async function POST(request: Request) {
  const fallback = `You can email us directly at ${site.email}.`;

  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    body = parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : {};
  } catch {
    return NextResponse.json({ ok: false, code: "bad_request", error: "We could not read that submission. Please try again." }, { status: 400 });
  }

  // Spam trap: a field real visitors never see. Also reject forms filled in under two seconds.
  const startedAt = typeof body.startedAt === "number" ? body.startedAt : 0;
  if ((typeof body.website === "string" && body.website.trim() !== "") || (startedAt && Date.now() - startedAt < 2000)) {
    return NextResponse.json({ ok: false, code: "rejected", error: `Your message could not be sent. ${fallback}` }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  const limit = rateLimit(`contact:${ip}`);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, code: "rate_limited", error: `Too many messages in a short time. Please wait a few minutes. ${fallback}` },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  const result = validateEnquiry(body);
  if (!result.ok) {
    return NextResponse.json({ ok: false, code: "invalid", error: "Please check the highlighted fields.", fields: result.errors }, { status: 422 });
  }

  const sent = await sendEnquiry(result.data);
  if (sent.ok) {
    return NextResponse.json({ ok: true });
  }

  if (sent.reason === "not_configured") {
    console.error("[contact] Form delivery is not configured: set FORMSPREE_FORM_ID.");
    return NextResponse.json(
      { ok: false, code: "not_configured", error: `Online sending is not available right now, so your message was not sent. ${fallback}` },
      { status: 503 },
    );
  }

  if (sent.reason === "rate_limited") {
    return NextResponse.json(
      { ok: false, code: "rate_limited", error: `Too many messages are being sent right now, so yours was not sent. Please try again in a minute. ${fallback}` },
      { status: 429 },
    );
  }

  console.error("[contact] Formspree did not accept the submission:", sent.detail);
  return NextResponse.json(
    { ok: false, code: "provider_error", error: `Your message could not be sent because of a problem on our side. ${fallback}` },
    { status: 502 },
  );
}
