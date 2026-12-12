import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/app/lib/page-metadata";
import { SITE_BRAND_ICON, URSULINE_HOME } from "@/app/lib/site";
import { AdvisoryContent } from "./AdvisoryContent";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Advisory",
    description: "Today’s cycle-day schedule, Ursuline Prayer, Pledge of Allegiance, and Advisory materials.",
    path: "/advisory/",
  }),
  robots: { index: false, follow: false },
};

export default function AdvisoryPage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f7f4ec_0%,#eef5ef_55%,#f7f4ec_100%)]">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-5xl flex-col px-5 pt-6 pb-8 sm:px-6 sm:pt-8 sm:pb-10">
        <div className="overflow-hidden rounded-3xl bg-[var(--site-navy)] shadow-xl">
          <div className="relative aspect-[4/1] min-h-40">
            <Image
              src="/media/branded/campus-entrance.png"
              alt=""
              fill
              priority
              className="object-cover"
            />
          </div>
          <div className="flex items-center gap-4 px-7 py-5 text-white sm:px-10">
            <Image
              src={SITE_BRAND_ICON}
              alt=""
              width={88}
              height={88}
              className="h-20 w-20 shrink-0 object-contain sm:h-24 sm:w-24"
            />
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-white/80 uppercase">
                Faith · Courage · Joy · Serviam
              </p>
              <h1 className="mt-1 font-serif text-4xl sm:text-5xl">
                Advisory
              </h1>
            </div>
          </div>
        </div>

        <AdvisoryContent />

        <footer className="flex items-center justify-between gap-4 border-t border-stone-300 pt-4 text-sm">
          <Link
            href={URSULINE_HOME}
            className="font-semibold text-[var(--ua-evergreen)] underline decoration-emerald-700/30 underline-offset-4 hover:decoration-emerald-700"
          >
            ← Back to classes
          </Link>
          <p className="text-xs text-stone-500">Ursuline Academy Dedham</p>
        </footer>
      </div>
    </main>
  );
}
