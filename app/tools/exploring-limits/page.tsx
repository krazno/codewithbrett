import Link from "next/link";
import { ExploringLimitsLazy } from "@/app/components/limits/ExploringLimitsLazy";
import { pageMetadata } from "@/app/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Exploring Limits",
  description:
    "Evaluate limits algebraically and see what a function approaches from the left and right of a hole in this Calculus Honors lesson.",
  path: "/tools/exploring-limits/",
});

export default function ExploringLimitsPage() {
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
      <ExploringLimitsLazy />
    </main>
  );
}
