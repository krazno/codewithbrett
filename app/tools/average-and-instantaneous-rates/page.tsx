import Link from "next/link";
import { CarRateLessonLazy } from "@/app/components/rate-of-change/CarRateLessonLazy";
import { pageMetadata } from "@/app/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Average Rate and Instantaneous Rate",
  description:
    "Practice average and instantaneous rates of change with Calculus Honors flash cards using the car model s(t) = t².",
  path: "/tools/average-and-instantaneous-rates/",
});

export default function AverageAndInstantaneousRatesPage() {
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
      <CarRateLessonLazy />
    </main>
  );
}
