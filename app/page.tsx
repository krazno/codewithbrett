import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  BRETT_FULL_NAME,
  BRETT_MEETING_URL,
  BRETT_PORTRAIT,
  DEFAULT_OG_IMAGE,
  SITE_BRAND_ICON,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  URSULINE_HOME,
} from "@/app/lib/site";
import "./gateway.css";

const title = `${SITE_NAME} | Brett Hannan`;
const profile = `${SITE_URL}/about/`;
const personId = `${profile}#person`;
const websiteId = `${SITE_URL}/#website`;
const roleSummary = "Software engineer, school leader, and educator.";

export const metadata: Metadata = {
  title: { absolute: title },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    title,
    description: SITE_DESCRIPTION,
    url: "/",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: SITE_DESCRIPTION,
    images: [{ url: DEFAULT_OG_IMAGE.url, alt: DEFAULT_OG_IMAGE.alt }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: SITE_NAME,
      alternateName: "codewithbrett.com",
      url: `${SITE_URL}/`,
      description: SITE_DESCRIPTION,
      image: new URL(SITE_BRAND_ICON, SITE_URL).href,
      publisher: { "@id": personId },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#homepage`,
      name: title,
      url: `${SITE_URL}/`,
      description: SITE_DESCRIPTION,
      isPartOf: { "@id": websiteId },
      about: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: BRETT_FULL_NAME,
      alternateName: "Brett Hannan",
      description: roleSummary,
      url: profile,
      image: new URL(BRETT_PORTRAIT.url, SITE_URL).href,
    },
  ],
};

export default function HomePage() {
  return (
    <main className="site-gateway">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="gateway-intro">
        <Image
          src={SITE_BRAND_ICON}
          alt=""
          width={96}
          height={96}
          className="gateway-brand"
          priority
        />
        <h1>{SITE_NAME}</h1>
        <p className="gateway-profile">
          <strong>Brett Hannan</strong><span aria-hidden="true"> · </span>{" "}{roleSummary}
        </p>
        <div className="gateway-actions">
          <Link href="/about/" className="gateway-action gateway-action-primary">
            View portfolio <ArrowRight aria-hidden="true" size={18} />
          </Link>
          <a href={BRETT_MEETING_URL} className="gateway-action">
            Schedule a meeting <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </div>
      </div>
      <Link href={URSULINE_HOME} className="gateway-classroom" aria-label="UA, Ursuline classroom">
        UA
      </Link>
    </main>
  );
}
