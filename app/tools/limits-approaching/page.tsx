import Link from "next/link";
import { LimitsApproachingLazy } from "@/app/components/limits/LimitsApproachingLazy";
import { pageMetadata } from "@/app/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Limits: What Are We Approaching?",
  description:
    "Learn limit notation and see how a function’s behavior near a point determines its limit. Work an example with a hole at x = 2.",
  path: "/tools/limits-approaching/",
});

export default function LimitsApproachingPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <p className="mb-4 text-sm">
        <Link
          href="/classes/calculus-h-d/"
          className="font-medium text-[var(--ua-evergreen)] hover:underline"
        >
          ← Back to Calculus H (D)
        </Link>
      </p>
      <LimitsApproachingLazy />
    </main>
  );
}
