"use client";

import { useState } from "react";
import { site } from "@/content/site";

/** Hidden field that only automated submitters fill in. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor="website">Leave this field empty</label>
      <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

/** Error panel: says what happened and always offers the email address. */
export function FormError({ message }: { message: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div role="alert" className="rounded-2xl border border-[#b42318]/30 bg-[#b42318]/[0.06] p-5 text-[0.98rem]">
      <p className="font-semibold text-[#8f1c13]">Not sent.</p>
      <p className="mt-1 text-ink">{message}</p>
      <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        <a href={`mailto:${site.email}`} className="font-semibold text-navy underline underline-offset-4 select-all">
          {site.email}
        </a>
        <button
          type="button"
          className="label text-muted hover:text-navy"
          onClick={() => {
            navigator.clipboard?.writeText(site.email).then(
              () => setCopied(true),
              () => setCopied(false),
            );
          }}
        >
          {copied ? "Copied" : "Copy address"}
        </button>
      </p>
    </div>
  );
}
