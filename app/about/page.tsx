import type { Metadata } from "next";
import { mediaById, requireRecord } from "@/app/lib/brett-portfolio/catalog";
import { SITE_URL } from "@/app/lib/site";
import Enhancements from "./Enhancements";
import Portfolio from "./Portfolio";
import "./portfolio.css";

const canonical = `${SITE_URL}/about/`;
const fullName = "Brett Michael Hannan";
const publicName = "Brett Hannan";
const personId = `${canonical}#person`;
const title = `${publicName} | STEAM Education & School Leadership`;
const description =
  "Brett Michael Hannan is a STEAM educator and school leader with 15+ years in education, spanning robotics, computer science, AI literacy, and digital fabrication.";
const socialCard = {
  url: new URL("/media/brett-portfolio/social-card-atlantic.jpg", SITE_URL).href,
  width: 1200,
  height: 630,
  alt: "Brett Hannan, software engineer, educator and school leader",
};

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  applicationName: publicName,
  authors: [{ name: fullName, url: canonical }],
  creator: fullName,
  publisher: publicName,
  keywords: null,
  alternates: { canonical },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    type: "profile",
    firstName: "Brett",
    lastName: "Hannan",
    locale: "en_US",
    siteName: publicName,
    url: canonical,
    title,
    description,
    images: [socialCard],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialCard],
  },
};

const paper = requireRecord("ihands");
const publicationUrl = "https://doi.org/10.1109/WI-IAT.2014.180";
const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${canonical}#profile`,
  name: title,
  description,
  url: canonical,
  inLanguage: "en-US",
  mainEntity: {
    "@type": "Person",
    "@id": personId,
    name: publicName,
    alternateName: fullName,
    givenName: "Brett",
    additionalName: "Michael",
    familyName: "Hannan",
    url: canonical,
    description,
    image: new URL(mediaById.portrait.file, SITE_URL).href,
    jobTitle: "Computer Science and Mathematics Teacher",
    worksFor: {
      "@type": "EducationalOrganization",
      "@id": `${SITE_URL}/#organization`,
      name: "Ursuline Academy",
      url: "https://www.ursulineacademy.net/",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of Massachusetts Dartmouth",
      url: "https://www.umassd.edu/",
    },
    sameAs: ["https://dblp.org/pid/156/6606.html"],
    knowsAbout: [
      "Software engineering",
      "STEAM education",
      "Educational leadership",
      "Computer science education",
      "Gifted education",
      "Robotics",
      "Digital fabrication",
      "AI literacy",
    ],
  },
  hasPart: {
    "@type": "ScholarlyArticle",
    "@id": publicationUrl,
    url: publicationUrl,
    name: paper.title,
    description: paper.description,
    sameAs: "https://dblp.org/rec/conf/webi/HannanZS14.html",
    author: [
      { "@id": personId },
      { "@type": "Person", name: "Xiaoqin Zhang" },
      { "@type": "Person", name: "Kristen Sethares" },
    ],
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profile).replace(/</g, "\\u003c"),
        }}
      />
      <Portfolio />
      <Enhancements />
    </>
  );
}
