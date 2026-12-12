import Link from "next/link";
import { FunctionGardenLazy } from "@/app/components/function-garden/FunctionGardenLazy";
import { pageMetadata } from "@/app/lib/page-metadata";
import { URSULINE_HOME } from "@/app/lib/site";

export const metadata = pageMetadata({
  title: "UA Function Garden",
  description:
    "Change inputs and compare outputs to explore functions, ordered pairs, domain, and range in an interactive Calculus Honors lesson.",
  path: "/tools/function-garden/",
});

export default function FunctionGardenPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <p className="mb-4 text-sm">
        <Link
          href={URSULINE_HOME}
          className="font-medium text-[var(--ua-evergreen)] hover:underline"
        >
          ← Back to classes
        </Link>
      </p>
      <FunctionGardenLazy />
    </main>
  );
}
