"use client";

import { useEffect, useRef, useState } from "react";
import type { FieldErrors } from "@/lib/enquiry";

export type SubmitState =
  | { status: "idle" }
  | { status: "sending" }
  | { status: "sent" }
  | { status: "error"; message: string; code?: string };

/**
 * Posts an enquiry to /api/contact. The state only becomes "sent" when the
 * server confirms the email provider accepted the message.
 */
export function useEnquiry() {
  const [state, setState] = useState<SubmitState>({ status: "idle" });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  // When the form appeared; the server rejects submissions made implausibly fast.
  const startedAt = useRef<number>(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function submit(payload: Record<string, unknown>) {
    setState({ status: "sending" });
    setFieldErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, startedAt: startedAt.current }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string; code?: string; fields?: FieldErrors } | null;
      if (res.ok && data?.ok === true) {
        setState({ status: "sent" });
        return true;
      }
      if (data?.fields) setFieldErrors(data.fields);
      setState({ status: "error", message: data?.error ?? "Your message could not be sent. Please try again.", code: data?.code });
      return false;
    } catch {
      setState({ status: "error", message: "We could not reach the server, so your message was not sent. Check your connection and try again." });
      return false;
    }
  }

  return { state, fieldErrors, setFieldErrors, submit, reset: () => setState({ status: "idle" }) };
}
