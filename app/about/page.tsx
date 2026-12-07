import type { Metadata } from "next";
import { mediaById, requireRecord } from "@/app/lib/brett-portfolio/catalog";
import settings from "@/app/lib/brett-portfolio/settings.json";
import {
  BRETT_COURSE_NAMES,
  BRETT_FULL_NAME,
  BRETT_PROFILE_UPDATED,
  BRETT_TEACHING_ROLE,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
} from "@/app/lib/site";
import Enhancements from "./Enhancements";
import Portfolio from "./Portfolio";
import "./portfolio.css";
import "./cinematic-media.css";
import "./cinematic-reveals.css";
import "./cinematic-schools.css";

const canonical = `${SITE_URL}/about/`;
const publicName = "Brett Hannan";
const personId = `${canonical}#person`;
const title = `${publicName} | Software Engineer, School Leader & Speaker`;
const socialTitle = `${publicName} | Engineering, Education & Leadership`;
const description =
  "Brett Hannan is a software engineer, school leader, and educator. Explore his work in AI research, robotics, computer science teaching, and conference speaking.";
const biography =
  "Brett Hannan is a software engineer, school leader, and educator. He built enterprise software, helped launch schools, and led academic teams. His work connects software, AI research, robotics, and education.";
const socialCard = {
  ...DEFAULT_OG_IMAGE,
  url: new URL(DEFAULT_OG_IMAGE.url, SITE_URL).href,
  alt: "Brett Hannan, software engineer, school leader, and speaker",
};

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  applicationName: publicName,
  authors: [{ name: BRETT_FULL_NAME, url: canonical }],
  creator: BRETT_FULL_NAME,
  publisher: publicName,
  keywords: null,
  alternates: { canonical },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    type: "profile",
    firstName: "Brett",
    lastName: "Hannan",
    locale: "en_US",
    siteName: SITE_NAME,
    url: canonical,
    title: socialTitle,
    description,
    images: [socialCard],
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description,
    images: [socialCard],
  },
};

const paper = requireRecord("ihands");
const facultyProfileUrl = requireRecord("ursuline").links[0].url;
const publicationUrl = "https://doi.org/10.1109/WI-IAT.2014.180";
const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${canonical}#profile`,
  name: title,
  description,
  url: canonical,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  inLanguage: "en-US",
  dateModified: BRETT_PROFILE_UPDATED,
  mainEntity: {
    "@type": "Person",
    "@id": personId,
    name: BRETT_FULL_NAME,
    alternateName: publicName,
    givenName: "Brett",
    additionalName: "Michael",
    familyName: "Hannan",
    url: canonical,
    description: biography,
    image: new URL(mediaById.portrait.file, SITE_URL).href,
    jobTitle: BRETT_TEACHING_ROLE,
    worksFor: {
      "@type": "EducationalOrganization",
      "@id": `${SITE_URL}/#organization`,
      name: "Ursuline Academy",
      url: "https://www.ursulineacademy.net/",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dedham",
        addressRegion: "MA",
        addressCountry: "US",
      },
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of Massachusetts Dartmouth",
      url: "https://www.umassd.edu/",
    },
    sameAs: [
      facultyProfileUrl,
      settings.contact,
      "https://dblp.org/pid/156/6606.html",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "Speaking and collaboration",
        url: `${canonical}#contact`,
      },
      {
        "@type": "ContactPoint",
        contactType: "Ursuline Academy school inquiries",
        url: facultyProfileUrl,
      },
    ],
    memberOf: {
      "@type": "ProgramMembership",
      programName: "AP Computer Science Principles Reader pool",
      hostingOrganization: {
        "@type": "Organization",
        name: "College Board",
        url: "https://www.collegeboard.org/",
      },
    },
    knowsAbout: [
      ...Object.values(BRETT_COURSE_NAMES),
      "Software engineering",
      "Applied AI research",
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
