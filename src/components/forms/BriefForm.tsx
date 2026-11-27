"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { contact, site } from "@/content/site";
import { LIMITS, validateEnquiry } from "@/lib/enquiry";
import { Chevron, Diamond, cx } from "@/components/ui";
import { useEnquiry } from "./useEnquiry";
import { FormError, Honeypot } from "./parts";

/** Reads an optional ?need= preselection (linked from the Services page). */
export function BriefFormFromParams() {
  const need = useSearchParams().get("need") ?? undefined;
  return <BriefForm key={need ?? ""} defaultNeed={need} />;
}

export function BriefForm({ defaultNeed }: { defaultNeed?: string }) {
  const { state, fieldErrors, setFieldErrors, submit } = useEnquiry();
  const [need, setNeed] = useState<string>(contact.needs.includes(defaultNeed ?? "") ? defaultNeed! : "");
  const formRef = useRef<HTMLFormElement>(null);
  const sending = state.status === "sending";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: fd.get("name"),
      email: fd.get("email"),
      company: fd.get("company"),
      need,
      context: fd.get("context"),
      timeline: fd.get("timeline"),
      source: fd.get("source"),
      website: fd.get("website"),
    };
    const check = validateEnquiry(payload);
    if (!check.ok) {
      setFieldErrors(check.errors);
      const first = Object.keys(check.errors)[0];
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    await submit(payload);
  }

  if (state.status === "sent") {
    return (
      <div role="status" className="rounded-[var(--radius-panel)] bg-navy p-8 text-paper md:p-12">
        <p className="label flex items-center gap-3 text-signal">
          <Diamond /> Brief sent
        </p>
        <h2 className="t-heading mt-6 text-paper">Thank you. Your message is with us.</h2>
        <p className="mt-5 max-w-[52ch] text-[1.05rem] leading-relaxed text-paper/80">
          We will read the context and reply from {site.email} if the project looks like a fit. In the meantime, you can look through the work.
        </p>
        <div className="mt-8 flex flex-wrap gap-8">
          <Link href="/work" className="link text-signal"><span>See the work</span><Chevron /></Link>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-10" aria-describedby="form-privacy">
      <div className="grid gap-10 md:grid-cols-2">
        <Field id="name" label="Name" hint="What should we call you?" error={fieldErrors.name}>
          <input id="name" name="name" autoComplete="name" required maxLength={LIMITS.name} className="field" aria-invalid={!!fieldErrors.name} aria-describedby={fieldErrors.name ? "name-error" : undefined} />
        </Field>
        <Field id="email" label="Work email" hint="Where can we reach you?" error={fieldErrors.email}>
          <input id="email" name="email" type="email" inputMode="email" autoComplete="email" required maxLength={LIMITS.email} className="field" aria-invalid={!!fieldErrors.email} aria-describedby={fieldErrors.email ? "email-error" : undefined} />
        </Field>
      </div>

      <Field id="company" label="Company or organisation" hint="Optional" error={fieldErrors.company}>
        <input id="company" name="company" autoComplete="organization" maxLength={LIMITS.company} className="field" />
      </Field>

      <ChoiceGroup legend="What do you need?" options={contact.needs} value={need} onChange={setNeed} />

      <Field id="context" label="Project context" hint="What are you building, changing, or trying to solve?" error={fieldErrors.context}>
        <textarea id="context" name="context" required rows={6} maxLength={LIMITS.context} className="field" aria-invalid={!!fieldErrors.context} aria-describedby={fieldErrors.context ? "context-error" : undefined} />
      </Field>

      <div className="grid gap-10 md:grid-cols-2">
        <Field id="timeline" label="Timeline" hint="Is there a date or milestone we should know about?">
          <input id="timeline" name="timeline" maxLength={LIMITS.timeline} className="field" />
        </Field>
        <Field id="source" label="How did you hear about us?" hint="Optional">
          <input id="source" name="source" maxLength={LIMITS.source} className="field" />
        </Field>
      </div>

      <Honeypot />

      {state.status === "error" && <FormError message={state.message} />}

      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <p id="form-privacy" className="max-w-[46ch] text-[0.92rem] text-muted">
          We use these details only to reply to your enquiry. See the <Link href="/privacy" className="underline underline-offset-4 hover:text-navy">privacy notice</Link>.
        </p>
        <button type="submit" className="btn-signal" disabled={sending} aria-busy={sending}>
          {sending ? "Sending…" : "Send the brief"}
          {!sending && <Chevron />}
        </button>
      </div>
    </form>
  );
}

function Field({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="label text-navy">{label}</span>
        {hint && <span className="text-[0.85rem] text-muted">{hint}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-[0.9rem] text-[#b42318]">
          {error}
        </p>
      )}
    </div>
  );
}

function ChoiceGroup({
  legend,
  hint,
  options,
  value,
  onChange,
}: {
  legend: string;
  hint?: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="flex w-full flex-wrap items-baseline justify-between gap-2">
        <span className="label text-navy">{legend}</span>
        {hint && <span className="text-[0.85rem] text-muted">{hint}</span>}
      </legend>
      <div className="mt-4 flex flex-wrap gap-2">
        {options.map((o) => {
          const active = value === o;
          return (
            <label
              key={o}
              className={cx(
                "inline-flex h-11 cursor-pointer items-center gap-2.5 rounded-full px-4 text-[0.95rem] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-navy",
                active ? "bg-navy text-paper" : "text-navy shadow-[inset_0_0_0_1px_var(--color-line)] hover:bg-stone",
              )}
            >
              <input
                type="radio"
                name={legend}
                value={o}
                checked={active}
                onChange={() => onChange(o)}
                onClick={() => active && onChange("")}
                className="sr-only"
              />
              {active && <Diamond className="size-[6px] text-signal" />}
              {o}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
