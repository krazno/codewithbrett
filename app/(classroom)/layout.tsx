import type { ReactNode } from "react";
import { ContentGuard } from "@/app/components/ContentGuard";
import { NavQuoteStrip } from "@/app/components/NavQuoteStrip";
import { QuoteFooter } from "@/app/components/QuoteFooter";
import { SiteHeader } from "@/app/components/SiteHeader";

export default function ClassroomLayout({ children }: { children: ReactNode }) {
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
