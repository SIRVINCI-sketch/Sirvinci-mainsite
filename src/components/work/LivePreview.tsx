"use client";

import { useState } from "react";
import { Chevron } from "@/components/ui";

/**
 * Optional embedded preview of a live website. Nothing loads until the visitor
 * asks for it. Some sites refuse to be embedded, so a direct link is always
 * shown alongside, and screenshots elsewhere on the page remain the primary view.
 */
export function LivePreview({ url, title }: { url: string; title: string }) {
  const [on, setOn] = useState(false);
  if (!on) {
    return (
      <button type="button" onClick={() => setOn(true)} className="link text-navy">
        <span>Load a live preview here</span>
        <Chevron direction="down" />
      </button>
    );
  }
  return (
    <div className="mt-2">
      <div className="overflow-hidden rounded-xl shadow-[0_0_0_1px_var(--color-line)]">
        <iframe
          src={url}
          title={`Live preview of ${title}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          className="h-[min(78vh,52rem)] w-full bg-paper"
        />
      </div>
      <p className="mt-3 text-[0.92rem] text-muted">
        If the preview stays blank, the site does not allow embedding.{" "}
        <a href={url} target="_blank" rel="noopener noreferrer" className="text-navy underline underline-offset-4">
          Open it in a new tab
        </a>
        .
      </p>
    </div>
  );
}
