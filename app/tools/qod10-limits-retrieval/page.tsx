import Link from "next/link";
import { Qod10LimitsRetrievalLazy } from "@/app/components/limits/Qod10LimitsRetrievalLazy";
import { pageMetadata } from "@/app/lib/page-metadata";

export const metadata = pageMetadata({
  title: "QOD10 | Limits Retrieval",
  description:
    "Review one-sided limits and limits at holes in four ungraded Calculus Honors problems with graphs and hints.",
  path: "/tools/qod10-limits-retrieval/",
});

export default function Qod10Page() {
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
      <Qod10LimitsRetrievalLazy />
    </main>
  );
}
