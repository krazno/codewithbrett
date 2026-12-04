import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BRETT_PORTRAIT, SITE_URL } from "@/app/lib/site";
import { FloorSwitch } from "./FloorSwitch";
import { ProjectRail } from "./ProjectRail";
import styles from "./portfolio.module.css";

const name = "Brett Hannan";
const fullName = "Brett Michael Hannan";
const role = "Robotics coach and STEAM educator";
const title = `${name} | Robotics Coach & STEAM Educator`;
const description =
  "Brett Michael Hannan is a robotics coach and STEAM educator with 15+ years in education. Explore his work in physical computing, AI literacy, and gifted education.";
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
      "Robotics",
      "STEAM education",
      "Physical computing",
      "Computer science education",
      "Educational leadership",
      "Gifted education",
      "AI literacy",
    ],
  },
};

const career = [
  {
    organization: "Ursuline Academy",
    role: "Computer science and mathematics teacher",
    detail: "I teach AP Computer Science Principles, AP Computer Science A, and Honors Calculus.",
    link: { href: "/", label: "Code with Brett classroom site" },
  },
  {
    organization: "Centner Academy",
    role: "Director of Artificial Intelligence & Innovation",
    detail: "I led work on classroom uses of AI and coached FIRST LEGO League teams.",
    link: { href: "https://centneracademy.com/robotics", label: "Centner Academy robotics program" },
  },
  {
    organization: "The Greene School",
    role: "Founding team, Chief Innovation Officer, and Assistant Head of School",
    detail: "I helped launch the school and build its technology program. At the Florida Council of Independent Schools convention, Denise Spirou and I were listed for a session on physical computing with Scratch and virtual reality.",
    link: {
      href: "https://www.fcis.org/uploaded/WORKSHOPS/2018_Convention/FCIS_Convention_Program_2018.pdf#page=13",
      label: "Florida Council of Independent Schools program",
    },
  },
  {
    organization: "The Sage School",
    role: "STEAM program design and teaching",
    detail: "I designed and led STEAM programs for gifted learners and taught computer science and mathematics.",
    link: {
      href: "https://www.wordpress.sageschool.org/2014/08/28/full-steam-ahead-at-sage/",
      label: "The Sage School’s iSTEAM announcement",
    },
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
    name: "Function Garden",
    detail: "Change an input and watch what happens to the ordered pairs, domain, and range.",
    href: "/tools/function-garden/",
    action: "Try Function Garden",
  },
  {
    name: "AI, the Brain, and Serviam",
    detail: "A lesson I use to help students understand how AI works and decide when to use it.",
    href: "/ursuline-ai/",
    action: "Explore the AI literacy lesson",
  },
  {
    name: "New England Farm Guide",
    detail: "An independent guide for finding farms across New England.",
    href: "https://newenglandfarmguide.com",
    action: "Visit New England Farm Guide",
  },
  {
    name: "New England Swimming Holes",
    detail: "An independent guide to places to swim across New England.",
    href: "https://newenglandswimmingholes.com",
    action: "Visit New England Swimming Holes",
  },
];

const notes = [
  {
    title: "Research & publications",
    records: [
      {
        label: "2014, IEEE/WIC/ACM",
        name: "iHANDs: Intelligent Health Advising and Decision-Support Agent",
        detail: "I co-authored this paper on health-information fusion and decision support with Xiaoqin Zhang and Kristen Sethares.",
        href: "https://dblp.org/rec/conf/webi/HannanZS14.html",
        action: "See the publication record and DOI",
      },
      {
        label: "2024, Research citation",
        name: "U.S. Patent 12,169,767",
        detail: "Curai’s patent on machine learning systems cites the iHANDs paper in its references.",
        href: "https://patents.justia.com/patent/12169767",
        action: "See the patent references",
      },
    ],
  },
  {
    title: "Speaking & workshops",
    records: [
      {
        label: "February 2027, Scheduled",
        name: "Branching Stories on Paper",
        detail: "A teen coding workshop on using paper stories to teach flowcharts, variables, and testing.",
        href: "https://www.clicweb.org/wp-content/uploads/2026/11/2027-VWW-Thursday-Descriptions.pdf#page=3",
        action: "See the workshop description",
      },
      {
        label: "April 2025, FIRST Championship program",
        name: "Building Beyond Bricks",
        detail: "The program listed Peter Valastro and me for a session on turning 3D CAD designs into LEGO build instructions and programming the builds in Scratch.",
        href: "https://www.chiefdelphi.com/uploads/short-url/cqTeEVySrjxrGcfbmIhXXCbKvc2.pdf#page=7",
        action: "See the FIRST Championship schedule",
      },
    ],
  },
  {
    title: "Awards & ambassadorships",
    records: [
      {
        label: "2024, FIRST LEGO League",
        name: "South Florida Coaches of the Year",
        detail: "Peter Valastro and I shared the coaching award.",
        href: "https://centneracademy.com/uncategorized/centner-coaches-named-best-in-south-florida",
        action: "Read Centner Academy’s announcement",
      },
      {
        label: "2018, South Florida Science Center and Aquarium",
        name: "Business Visionary Award",
        detail: "Part of the center’s STEM Innovation Awards.",
        href: "https://aroundwellington.com/science-center-presents-the-stem-innovation-awards/",
        action: "Read the STEM Innovation Awards coverage",
      },
      {
        label: "2018, Makey Makey",
        name: "Inaugural Makey Makey Ambassador cohort",
        detail: "Makey Makey highlighted my teaching guide on how software and hardware work together.",
        href: "https://makeymakey.com/blogs/blog/introducing-our-fall-2018-ambassador-class",
        action: "See the ambassador announcement",
      },
      {
        label: "LEGO Education",
        name: "LEGO Education Ambassador",
        href: "https://education.lego.com/en-us/resources/florida/",
        action: "Read my LEGO Education classroom perspective",
      },
    ],
  },
  {
    title: "Press & media",
    records: [
      {
        label: "2020, WPBF",
        name: "Taking The Greene School online",
        detail: "I spoke with WPBF about how we kept students learning when classes moved online.",
        href: "https://www.wpbf.com/article/the-greene-school-goes-beyond-the-classroom-to-teaching-online/31783557",
        action: "Watch the WPBF interview",
      },
      {
        label: "Centner Academy",
        name: "Classroom and robotics work",
        href: "https://vimeo.com/780725666",
        action: "Watch my Centner Academy video",
      },
    ],
  },
];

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
          <a href="#selected-work">Work</a>
          <a href="#experience">Career</a>
          <a href="#recognition">Research & awards</a>
        </nav>
        <header className={styles.hero}>
          <div>
            <h1>{name}</h1>
            <p className={styles.role}>{role}</p>
            <p className={styles.intro}>
              I’m Brett Michael Hannan. I teach computer science and calculus,
              design STEAM programs, and have coached FIRST LEGO League teams.
              I like projects where students can write the code, build the
              hardware, and test the two together.
            </p>
          </div>
          <div className={styles.portrait}>
            <div className={styles.portraitGeometry} aria-hidden="true" />
            <Image
              src={BRETT_PORTRAIT.url}
              alt={BRETT_PORTRAIT.alt}
              width={BRETT_PORTRAIT.width}
              height={BRETT_PORTRAIT.height}
              sizes="(max-width: 42rem) 13rem, 21rem"
              priority
            />
          </div>
        </header>
      </div>

      <section id="selected-work" className={`${styles.wrap} ${styles.section} ${styles.workSection}`} aria-labelledby="work-heading">
        <h2 id="work-heading">Robotics, code & fabrication</h2>
        <div className={styles.featureLayout}>
          <article className={styles.featureStory}>
            <p className={styles.projectContext}>FIRST LEGO League at Centner Academy</p>
            <h3>The Anywhere Machine</h3>
            <p>
              The Mighty Bees, a team I coached, built a floor pad so people
              could explore Google Maps by walking in place. They wired it to
              a Makey Makey board, which turned their steps into keystrokes.
            </p>
            <a href="https://centneracademy.com/kraz/mighty-bees-innovate-with-anywhere-machine">
              Read how the Mighty Bees built it
            </a>
            <details className={styles.archiveItem}>
              <summary>Try a floor switch</summary>
              <FloorSwitch />
            </details>
          </article>
          <figure className={styles.fieldPhoto}>
            <Image
              src="/media/about/brett/robotics-mentoring.jpg"
              alt="Brett Hannan speaking with students at a robotics event"
              width={1024}
              height={768}
              sizes="(max-width: 42rem) 90vw, 42vw"
            />
            <figcaption>Coaching at a student robotics event.</figcaption>
          </figure>
        </div>

        <h3 className={styles.workSubhead}>Teaching tools & side projects</h3>
        <ProjectRail>
          {projects.map((project) => (
            <li key={project.href}>
              <article className={styles.project}>
                <h4>{project.name}</h4>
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

      <section id="experience" className={styles.experience} aria-labelledby="experience-heading">
        <div className={`${styles.wrap} ${styles.experienceLayout}`}>
          <header className={styles.experienceIntro}>
            <h2 id="experience-heading">Career</h2>
            <p>
              I’ve worked in education for more than 15 years. I spent 10 of
              those years building programs in venture-backed startup schools.
            </p>
          </header>
          <ol className={styles.timeline}>
            {career.map((entry) => (
              <li key={entry.organization}>
                <h3>{entry.organization}</h3>
                {entry.role && <p className={styles.jobTitle}>{entry.role}</p>}
                {entry.detail && <p>{entry.detail}</p>}
                {entry.link && (
                  <p className={styles.references}>
                    {entry.link.href === "/" ? (
                      <Link href={entry.link.href}>{entry.link.label}</Link>
                    ) : (
                      <a href={entry.link.href}>{entry.link.label}</a>
                    )}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="recognition" className={`${styles.wrap} ${styles.section}`} aria-labelledby="recognition-heading">
        <h2 id="recognition-heading">Research & recognition</h2>
        <div className={styles.archive}>
          {notes.map((group) => (
            <details key={group.title} className={styles.archiveItem}>
              <summary>{group.title}</summary>
              <ul className={styles.recordList}>
                {group.records.map((record) => (
                  <li key={record.href}>
                    <p className={styles.recordLabel}>{record.label}</p>
                    <h3>{record.name}</h3>
                    {record.detail && <p>{record.detail}</p>}
                    <a href={record.href}>{record.action}</a>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </section>

      <footer className={`${styles.wrap} ${styles.footer}`}>
        <Link href="/">Code with Brett</Link>
        <a href="#top">Back to top</a>
      </footer>
    </main>
  );
}
