import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { BRETT_PORTRAIT, SITE_URL } from "@/app/lib/site";
import { ProjectRail } from "./ProjectRail";
import styles from "./portfolio.module.css";

const name = "Brett Hannan";
const fullName = "Brett Michael Hannan";
const role = "Educator & STEM Program Builder";
const title = `${name} | Education Leader in AI & Robotics`;
const description =
  "Brett Michael Hannan is an educational leader with 15+ years of experience in school innovation, artificial intelligence, robotics, and gifted education.";
const profileUrl = `${SITE_URL}/about/`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  applicationName: name,
  publisher: name,
  authors: [{ name: fullName, url: profileUrl }],
  creator: fullName,
  keywords: null,
  robots: { index: true, follow: true },
  alternates: { canonical: profileUrl },
  openGraph: {
    type: "profile",
    siteName: name,
    firstName: "Brett",
    lastName: "Hannan",
    title,
    description,
    url: profileUrl,
    images: [BRETT_PORTRAIT],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: [{ url: BRETT_PORTRAIT.url, alt: BRETT_PORTRAIT.alt }],
  },
};

const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${profileUrl}#profile`,
  url: profileUrl,
  name: title,
  description,
  mainEntity: {
    "@type": "Person",
    "@id": `${profileUrl}#person`,
    name,
    alternateName: fullName,
    givenName: "Brett",
    additionalName: "Michael",
    familyName: "Hannan",
    url: profileUrl,
    description,
    image: new URL(BRETT_PORTRAIT.url, SITE_URL).href,
    jobTitle: role,
    sameAs: ["https://dblp.org/pid/156/6606.html"],
    knowsAbout: [
      "Educational leadership",
      "STEM program development",
      "Gifted education",
      "Computer science education",
      "Artificial intelligence literacy",
      "Robotics education",
      "Software engineering",
    ],
  },
};

const career = [
  {
    organization: "Ursuline Academy",
    role: "Computer science and mathematics teacher",
    detail: "Teach AP computer science and honors calculus. Build interactive lessons for students to use in class and on their own.",
    links: [{ href: "/", label: "Code with Brett classroom site" }],
  },
  {
    organization: "Centner Academy",
    role: "Director of Artificial Intelligence & Innovation",
    detail: "Led school innovation work in artificial intelligence and coached robotics.",
  },
  {
    organization: "The Greene School",
    role: "Chief Innovation Officer, Assistant Head of School, and computer science teacher",
    detail: "Developed STEM programs, presented on physical computing and virtual reality, and helped lead the transition to online learning.",
    links: [
      {
        href: "https://www.fcis.org/uploaded/WORKSHOPS/2018_Convention/FCIS_Convention_Program_2018.pdf#page=13",
        label: "Florida Council of Independent Schools session",
      },
      {
        href: "https://www.wpbf.com/article/the-greene-school-goes-beyond-the-classroom-to-teaching-online/31783557",
        label: "WPBF interview on online learning",
      },
    ],
  },
  {
    organization: "The Sage School",
    role: "Computer science and mathematics teacher",
    detail: "Taught computer science and mathematics in a program designed for academically gifted learners.",
    links: [{ href: "https://www.wordpress.sageschool.org/about-sage/fast-facts/", label: "About the gifted education program" }],
  },
  {
    organization: "Royal Bank of Scotland",
  },
  {
    organization: "Naval Undersea Warfare Center",
    role: "Software engineering",
  },
];

const projects = [
  {
    category: "AI education",
    name: "AI, the Brain, and Serviam",
    detail: "A classroom lesson on how AI works and how students can decide when to use it.",
    href: "/ursuline-ai/",
    action: "Open the AI literacy lesson",
  },
  {
    category: "Interactive math",
    name: "Function Garden",
    detail: "An interactive exploration of functions. Change an input and see how ordered pairs, domain, and range fit together.",
    href: "/tools/function-garden/",
    action: "Try Function Garden",
  },
  {
    category: "Independent web project",
    name: "New England Farm Guide",
    detail: "A regional guide for finding farms in New England.",
    href: "https://newenglandfarmguide.com",
    action: "Visit New England Farm Guide",
  },
  {
    category: "Independent web project",
    name: "New England Swimming Holes",
    detail: "A guide to swimming holes around New England.",
    href: "https://newenglandswimmingholes.com",
    action: "Visit New England Swimming Holes",
  },
];

const ambassadorPrograms = [
  "MagicSchool AI",
  "LEGO Education",
  "Amazon Future Engineer",
  "MIT Media Lab",
  <a key="makey-makey" href="https://makeymakey.com/blogs/blog/introducing-our-fall-2018-ambassador-class">
    Makey Makey, Fall 2018
  </a>,
];

const awards = [
  <a key="stem-award" href="https://ansg.org/wp-content/uploads/2018/12/ANSG_Palm-Beach-Society_STEM_12.7.18.pdf#page=1">
    Business Visionary STEM Innovation Award
  </a>,
  "Governor’s Proclamation for STEAM Education",
  "NASA Education Recognition for Maker Space Innovation",
  "Best Robotics Coach in South Florida",
];

const research = [
  <a key="ieee" href="https://doi.org/10.1109/WI-IAT.2014.180">
    iHANDS: Intelligent Health Advising and Decision-Support Agent, IEEE/WI-IAT (2014)
  </a>,
  "Applying Big Data Analytics in Bioinformatics and Medicine (2017)",
  "Focus on Healthful Fats and Diet Patterns (2017)",
];

function BackgroundList({ title, items }: { title: string; items: readonly ReactNode[] }) {
  return (
    <section>
      <h3>{title}</h3>
      <ul>
        {items.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
    </section>
  );
}

export default function AboutPage() {
  return (
    <main className={styles.portfolio} id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />
      <div className={styles.scrollProgress} aria-hidden="true" />
      <div className={styles.wrap}>
        <nav className={styles.sectionNav} aria-label="Portfolio">
          <a href="#experience">Experience</a>
          <a href="#selected-work">Selected work</a>
          <a href="#recognition">Recognition</a>
        </nav>
        <header className={styles.hero}>
          <div className={styles.heroText}>
            <h1>{name}</h1>
            <p className={styles.role}>{role}</p>
            <p className={styles.intro}>
              Brett Michael Hannan is an educator and educational leader with more
              than 15 years of experience in school innovation, artificial
              intelligence, robotics, and gifted education. He spent 10 years
              building STEM programs in venture-backed startup schools.
            </p>
          </div>
          <figure className={styles.portrait}>
            <div className={styles.portraitGeometry} aria-hidden="true" />
            <Image
              src={BRETT_PORTRAIT.url}
              alt={BRETT_PORTRAIT.alt}
              width={BRETT_PORTRAIT.width}
              height={BRETT_PORTRAIT.height}
              sizes="(max-width: 42rem) 15rem, 25rem"
              priority
            />
          </figure>
        </header>
      </div>

      <section id="experience" className={styles.experience} aria-labelledby="experience-heading">
        <div className={`${styles.wrap} ${styles.experienceLayout}`}>
          <div className={styles.experienceIntro}>
            <h2 id="experience-heading">Experience</h2>
            <figure className={styles.fieldPhoto}>
              <Image
                src="/media/about/brett/robotics-mentoring.jpg"
                alt="Brett Hannan working with a student robotics team"
                width={1024}
                height={768}
                sizes="(max-width: 42rem) 75vw, 24rem"
              />
              <figcaption>Working with a student robotics team</figcaption>
            </figure>
          </div>
          <ol className={styles.timeline}>
            {career.map((entry) => (
              <li key={entry.organization}>
                <h3>{entry.organization}</h3>
                {entry.role && <p className={styles.jobTitle}>{entry.role}</p>}
                {entry.detail && <p>{entry.detail}</p>}
                {entry.links && (
                  <ul className={styles.references}>
                    {entry.links.map(({ href, label }) => (
                      <li key={href}>
                        {href === "/" ? <Link href={href}>{label}</Link> : <a href={href}>{label}</a>}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="selected-work" className={`${styles.wrap} ${styles.section}`} aria-labelledby="work-heading">
        <h2 id="work-heading">Selected work</h2>
        <ProjectRail>
          {projects.map((project) => (
            <li key={project.href}>
              <article className={styles.project}>
                <p className={styles.category}>{project.category}</p>
                <h3>{project.name}</h3>
                <p>{project.detail}</p>
                {project.href.startsWith("/") ? (
                  <Link href={project.href}>{project.action}</Link>
                ) : (
                  <a href={project.href}>{project.action}</a>
                )}
              </article>
            </li>
          ))}
        </ProjectRail>
      </section>

      <section id="recognition" className={`${styles.wrap} ${styles.section}`} aria-labelledby="recognition-heading">
        <h2 id="recognition-heading">Recognition & research</h2>
        <div className={styles.credentials}>
          <BackgroundList title="Ambassadorships" items={ambassadorPrograms} />
          <BackgroundList title="Awards" items={awards} />
          <BackgroundList title="Selected publications" items={research} />
          <BackgroundList title="Education" items={["M.S. in Computation Sciences", "B.S. in Software Engineering"]} />
        </div>
      </section>

      <footer className={`${styles.wrap} ${styles.footer}`}>
        <Link href="/">Code with Brett</Link>
        <a href="#top">Back to top</a>
      </footer>
    </main>
  );
}
