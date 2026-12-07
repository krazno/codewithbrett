import Link from "next/link";
import { UnderstandingLimitPropertiesLazy } from "@/app/components/limit-properties/UnderstandingLimitPropertiesLazy";
import { pageMetadata } from "@/app/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Understanding Limit Properties",
  description:
    "See why the eight limit laws work through graphs, numerical tables, and step-by-step algebra, then try guided practice.",
  path: "/tools/limit-properties/",
});

export default function LimitPropertiesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl min-w-0 px-4 py-6 sm:px-6 sm:py-8">
      <p className="mb-4 text-sm">
        <Link
          href="/classes/calculus-h-d/"
          className="font-medium text-[var(--ua-evergreen)] hover:underline"
        >
          ← Back to Calculus H (D)
        </Link>
      </p>
      <UnderstandingLimitPropertiesLazy />
    </main>
  );
}
