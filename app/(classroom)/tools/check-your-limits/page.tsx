import Link from "next/link";
import { CheckYourLimitsLazy } from "@/app/components/limits/CheckYourLimitsLazy";
import { pageMetadata } from "@/app/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Check Your Limits | QOD Follow-Up",
  description:
    "Try five Calculus Honors problems on holes, one-sided limits, and when a two-sided limit exists, with graphs and feedback.",
  path: "/tools/check-your-limits/",
});

export default function CheckYourLimitsPage() {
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
      <CheckYourLimitsLazy />
    </main>
  );
}
