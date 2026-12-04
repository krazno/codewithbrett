"use client";

import type { ReactNode } from "react";
import { useSelectedLayoutSegment } from "next/navigation";
import { ContentGuard } from "./ContentGuard";
import { NavQuoteStrip } from "./NavQuoteStrip";
import { QuoteFooter } from "./QuoteFooter";
import { SiteHeader } from "./SiteHeader";

export function ClassroomShell({ children }: { children: ReactNode }) {
  const segment = useSelectedLayoutSegment();

  if (segment === "about") return children;

  return (
    <>
      <NavQuoteStrip />
      <SiteHeader />
      <div className="classroom-content flex-1">
        <ContentGuard>{children}</ContentGuard>
      </div>
      <QuoteFooter />
    </>
  );
}
