"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** The closing call to action is redundant on the contact page itself. */
export function FooterCta({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/contact") return <div className="pt-16" />;
  return <>{children}</>;
}
