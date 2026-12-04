import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BRETT_PORTRAIT, SITE_URL } from "@/app/lib/site";
import { conferenceGroups } from "./conferences";
import { FloorSwitch } from "./FloorSwitch";
import { ProjectRail } from "./ProjectRail";
import styles from "./portfolio.module.css";

const name = "Brett Hannan";
const fullName = "Brett Michael Hannan";
const role = "Education leader and STEAM program designer";
const title = `${name} | STEAM Education & Innovation`;
const description =
  "Brett Michael Hannan is an education leader with 15+ years of experience in computer science, robotics, makerspaces, digital fabrication, and AI literacy.";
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
      "Makerspace education",
      "Digital fabrication",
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
    detail: "I led classroom AI initiatives and coached robotics teams as they took their prototypes to competition.",
    link: { href: "https://centneracademy.com/robotics", label: "Centner Academy robotics program" },
  },
  {
    organization: "The Greene School",
    role: "Founding team, Chief Innovation Officer, and Assistant Head of School",
    detail: "I helped launch the school and build its technology program.",
    link: {
      href: "https://www.thegreeneschool.com/about-us",
      label: "The Greene School’s history",
    },
  },
  {
    organization: "The Sage School",
    role: "Computer science and mathematics teacher",
    detail: "I designed and led STEAM programs for gifted learners.",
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
  {
    organization: "Robotics summer programs",
    role: "Summer camp director and robotics instructor",
    detail: "I directed a computer science robotics camp and taught summer robotics for Fall River Public Schools.",
    link: {
      href: "https://www.grantgroup.com/wp-content/uploads/2014/09/FallRiverEducator_Summer2013.pdf#page=9",
      label: "Fall River’s summer robotics program",
    },
  },
  {
    organization: "Navitas at UMass Dartmouth",
    role: "Tutor",
    detail: "I tutored students in the university’s international pathway program.",
    link: {
      href: "https://www.umassd.edu/media/umassdartmouth/neche/neche-2020/UMD-NECHE-2020-Comprehensive-Self-Study_forweb.pdf#page=113",
      label: "UMass Dartmouth’s Navitas program history",
    },
  },
];

const projects = [
  {
    name: "Function Garden",
    detail: "Test different inputs, trace their outputs, and explore the domain and range of a function.",
    href: "/tools/function-garden/",
    action: "Try Function Garden",
  },
  {
    name: "AI, the Brain, and Serviam",
    detail: "Students explore how AI predicts text, check its claims against evidence, and decide when to use it.",
    href: "/ursuline-ai/",
    action: "Explore the AI literacy lesson",
  },
  {
    name: "Building Beyond Bricks",
    detail: "From a 3D CAD drawing to LEGO build instructions and a robot programmed in Scratch.",
    href: "https://www.chiefdelphi.com/uploads/short-url/cqTeEVySrjxrGcfbmIhXXCbKvc2.pdf#page=7",
    action: "See the fabrication and coding session",
  },
  {
    name: "New England Farm Guide",
    detail: "Find farms to visit across New England.",
    href: "https://newenglandfarmguide.com",
    action: "Visit New England Farm Guide",
  },
  {
    name: "New England Swimming Holes",
    detail: "Discover places to swim around the region.",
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
        label: "2023–2025",
        name: "Amazon Future Engineer Teacher Ambassador",
        detail: "I joined the inaugural teacher ambassador cohort.",
        href: "https://www.aboutamazon.com/news/community/amazon-future-engineer-program",
        action: "Read about Amazon Future Engineer",
      },
      {
        label: "2024 cohort",
        name: "LEGO Education Ambassador",
        href: "https://education.lego.com/en-us/resources/florida/",
        action: "Read my comments on teaching with LEGO Education",
      },
      {
        label: "2025",
        name: "MagicSchool Ambassador",
        detail: "I joined the program as an educator working on classroom AI.",
        href: "https://www.magicschool.ai/",
        action: "Visit MagicSchool",
      },
    ],
  },
  {
    title: "Press & media",
    records: [
      {
        label: "2014, The Sage School",
        name: "Full STEAM Ahead at Sage",
        href: "https://www.wordpress.sageschool.org/2014/08/28/full-steam-ahead-at-sage/",
        action: "Read the iSTEAM launch story",
      },
      {
        label: "2017, WPBF",
        name: "New technology at The Greene School",
        detail: "WPBF looks at how students used the Microsoft HoloLens.",
        href: "https://www.wpbf.com/article/new-technology-at-the-greene-school/9232412",
        action: "Watch WPBF’s school technology segment",
      },
      {
        label: "2018, Palm Beach Society",
        name: "STEM Innovation Awards",
        href: "https://ansg.org/wp-content/uploads/2018/12/ANSG_Palm-Beach-Society_STEM_12.7.18.pdf#page=1",
        action: "Read the original print coverage",
      },
      {
        label: "2019, The Greene School",
        name: "Computer Science Week",
        href: "https://www.youtube.com/watch?v=koWaFha-0TI",
        action: "Open the archived video listing",
      },
      {
        label: "2020, WPBF",
        name: "Taking The Greene School online",
        detail: "I spoke with WPBF about how we kept students learning when classes moved online.",
        href: "https://www.wpbf.com/article/the-greene-school-goes-beyond-the-classroom-to-teaching-online/31783557",
        action: "Watch the WPBF interview",
      },
      {
        label: "2022, Centner Academy",
        name: "Classroom and robotics work",
        href: "https://vimeo.com/780725666",
        action: "Watch my Centner Academy video",
      },
    ],
  },
  {
    title: "Teaching & makerspace resources",
    records: [
      {
        label: "Classroom resources",
        name: "Tools for writing and programming",
        href: "/resources/",
        action: "Browse Code with Brett’s resource list",
      },
      {
        label: "Calculus interactive",
        name: "From average to instantaneous rates",
        href: "/tools/average-to-instantaneous/",
        action: "Try the rate-of-change activity",
      },
      {
        label: "Calculus interactive",
        name: "Exploring limits",
        href: "/tools/exploring-limits/",
        action: "Try the limits activity",
      },
      {
        label: "Fabrication at The Greene School",
        name: "The Greene School Fab Lab",
        detail: "The school’s current program introduces students to tools such as laser cutters and 3D printers.",
        href: "https://www.thegreeneschool.com/academics/innovation/ascend/fab-lab",
        action: "Explore the school’s Fab Lab",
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
          <a href="#experience">Experience</a>
          <a href="#selected-work">Work</a>
          <a href="#conferences">Conferences</a>
          <a href="#recognition">Research</a>
        </nav>
        <header className={styles.hero}>
          <div>
            <h1>{name}</h1>
            <p className={styles.role}>{role}</p>
            <p className={styles.intro}>
              I’m Brett Michael Hannan. I build school programs where students
              write software, design robots, and turn their drawings into working
              prototypes. My work spans computer science, AI literacy, and digital
              fabrication in classrooms and makerspaces.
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

      <section id="experience" className={styles.experience} aria-labelledby="experience-heading">
        <div className={`${styles.wrap} ${styles.experienceLayout}`}>
          <header className={styles.experienceIntro}>
            <h2 id="experience-heading">Experience</h2>
            <p>
              I’ve spent more than 15 years in education, including a decade
              building programs in venture-backed startup schools.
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

      <section id="selected-work" className={`${styles.wrap} ${styles.section} ${styles.workSection}`} aria-labelledby="work-heading">
        <h2 id="work-heading">Selected work</h2>
        <h3 className={styles.workSubhead}>Classroom tools & independent projects</h3>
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

        <div className={styles.featureLayout}>
          <article className={styles.featureStory}>
            <p className={styles.projectContext}>Student robotics at Centner Academy</p>
            <h3>The Anywhere Machine</h3>
            <p>
              The Mighty Bees earned a bid to regionals with a Makey Makey
              floor pad that let people explore Google Maps by walking in place.
              I coached the team as they built and tested it.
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
            <figcaption>With students at a robotics event.</figcaption>
          </figure>
        </div>
      </section>

      <section id="conferences" className={`${styles.wrap} ${styles.section}`} aria-labelledby="conference-heading">
        <h2 id="conference-heading">Conferences & workshops</h2>
        <div className={styles.archive}>
          {conferenceGroups.map(({ period, engagements }) => (
            <details key={period} className={styles.archiveItem}>
              <summary>{period}</summary>
              <ol className={styles.engagements}>
                {engagements.map((entry) => (
                  <li key={`${entry.date}-${entry.event}-${entry.session ?? ""}`}>
                    <p className={styles.engagementDate}>{entry.date}</p>
                    <div>
                      <h3>{entry.event}</h3>
                      {entry.session && <p>{entry.session}</p>}
                      <div className={styles.engagementSource}>
                        <p>{entry.status}</p>
                        {entry.source && <a href={entry.source.href}>{entry.source.label}</a>}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </details>
          ))}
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
                    {record.href.startsWith("/") ? (
                      <Link href={record.href}>{record.action}</Link>
                    ) : (
                      <a href={record.href}>{record.action}</a>
                    )}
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
