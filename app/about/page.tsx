import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { PhotoCarousel } from "../components/PhotoCarousel";
import { SITE_URL } from "@/app/lib/site";
import styles from "./portfolio.module.css";

const name = "Brett Hannan";
const role = "Educator & Software Engineer";
const title = `${name} | ${role}`;
const description =
  "Explore Brett Hannan’s portfolio of AI literacy lessons, interactive math tools, robotics education, and independent web projects.";
const profileUrl = `${SITE_URL}/about/`;
const portrait = {
  url: "/media/branded/brett-hannan.png",
  width: 220,
  height: 285,
  alt: "Portrait of Brett Hannan",
};

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  applicationName: name,
  publisher: name,
  keywords: [name, "computer science education", "AI literacy", "robotics education", "software engineering"],
  alternates: { canonical: profileUrl },
  openGraph: {
    type: "profile",
    siteName: name,
    firstName: "Brett",
    lastName: "Hannan",
    title,
    description,
    url: profileUrl,
    images: [portrait],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: [{ url: portrait.url, alt: portrait.alt }],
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
    url: profileUrl,
    image: new URL(portrait.url, SITE_URL).href,
    jobTitle: role,
    knowsAbout: [
      "Computer science education",
      "Artificial intelligence literacy",
      "Robotics education",
      "Software engineering",
    ],
  },
};

const projects = [
  {
    category: "AI education",
    name: "AI, the Brain, and Serviam",
    description: "A classroom lesson I designed to help students explore how AI works and practice deciding when to use it.",
    href: "/ursuline-ai/",
    action: "Open the AI literacy lesson",
  },
  {
    category: "Interactive math",
    name: "Function Garden",
    description: "An interactive I built for exploring functions. Change the input and see how the ordered pairs, domain, and range fit together.",
    href: "/tools/function-garden/",
    action: "Try Function Garden",
  },
  {
    category: "Web development",
    name: "New England Farm Guide",
    description: "An independent web project that helps people discover farms in New England.",
    href: "https://newenglandfarmguide.com",
    action: "Visit New England Farm Guide",
  },
  {
    category: "Web development",
    name: "New England Swimming Holes",
    description: "An independent guide for finding swimming holes around New England.",
    href: "https://newenglandswimmingholes.com",
    action: "Visit New England Swimming Holes",
  },
];

const experience = [
  "Centner Academy · Miami, FL — Director of Artificial Intelligence & Innovation; Robotics Coach & Founder",
  "The Greene School · West Palm Beach, FL — Computer Science Teacher; Chief Innovation Officer & Founder",
  "The Sage School · Foxborough, MA — Computer Science and Mathematics Teacher",
  "Naval Undersea Warfare Center · Newport, RI — Software Engineering",
];

const education = [
  "M.S. in Computation Sciences",
  "B.S. in Software Engineering",
];

const awards = [
  "Governor’s Proclamation for STEAM Education",
  "South Florida Business Visionary Award",
  "NASA Education Recognition for Maker Space Innovation",
  "Best Robotics Coach in South Florida",
];

const memberships = [
  "MagicSchool AI Ambassador",
  "LEGO Education Ambassador",
  "Amazon Future Engineer Teacher Ambassador",
  "MIT Media Lab Ambassador",
];

const publications: ReactNode[] = [
  "Applying Big Data Analytics in Bioinformatics and Medicine (2017)",
  "Focus on Healthful Fats and Diet Patterns (2017)",
  <>
    iHANDS: Intelligent Health Advising and Decision-Support Agent — IEEE/WI-IAT
    Conference (2014) ·{" "}
    <a
      href="https://doi.org/10.1109/WI-IAT.2014.180"
      target="_blank"
      rel="noopener noreferrer"
      className={styles.inlineLink}
    >
      View IEEE publication
    </a>
  </>,
  "Featured in Palm Beach Post, South Florida Science Center, NASA Education, and MIT Media Lab pieces on classroom innovation and robotics",
];

const catPhotos = [
  {
    src: "/media/about/cat/business-cat.jpg",
    alt: "A black cat wearing a white collar and striped necktie at a desk behind a keyboard",
  },
  {
    src: "/media/about/cat/yoga-mat.jpg",
    alt: "A black cat lounging on an orange yoga mat with a waterfront view behind",
  },
  {
    src: "/media/about/cat/sleeping-white-bed.jpg",
    alt: "A black cat with white whiskers sleeping on a white quilted bedspread",
  },
  {
    src: "/media/about/cat/sleeping-skyline.jpg",
    alt: "A black cat sleeping in sunlight on a bed with a water and city skyline view",
  },
] as const;

const lifePhotos = [
  {
    src: "/media/about/brett/graffiti-wall.jpg",
    alt: "Brett Hannan with friends posing playfully in front of a colorful graffiti mural",
  },
  {
    src: "/media/about/brett/robotics-students.jpg",
    alt: "Brett Hannan with a student robotics team at an event",
  },
  {
    src: "/media/about/brett/umass-graduation.jpg",
    alt: "Brett Hannan at his University of Massachusetts Dartmouth graduation with family",
  },
  {
    src: "/media/about/brett/umass-friends.jpg",
    alt: "Brett Hannan smiling with friends indoors, wearing a UMass Dartmouth shirt",
  },
  {
    src: "/media/about/brett/robotics-mentoring.jpg",
    alt: "Brett Hannan talking with a student robotics team",
  },
  {
    src: "/media/about/brett/bridge-city.jpg",
    alt: "Brett Hannan in a blue jacket and sunglasses by a stone bridge overlooking a city",
  },
] as const;

function BackgroundList({
  title,
  items,
}: {
  title: string;
  items: readonly ReactNode[];
}) {
  return (
    <section className={styles.backgroundList}>
      <h3>{title}</h3>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default function AboutPage() {
  return (
    <main className={styles.portfolio}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />
      <div className={styles.container}>
        <header className={styles.hero}>
          <div>
            <h1>{name}</h1>
            <p className={styles.role}>{role}</p>
            <p className={styles.intro}>
              I teach computer science and mathematics and build tools that
              help students explore how things work. My work spans AI literacy,
              robotics, interactive math, and independent web projects.
            </p>
            <div className={styles.actions}>
              <a className={styles.primaryLink} href="#selected-work">
                Explore my work
              </a>
              <Link className={styles.secondaryLink} href="/">
                Visit Code with Brett
              </Link>
            </div>
          </div>
          <div className={styles.portraitFrame}>
            <Image
              src={portrait.url}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              className={styles.portrait}
              priority
            />
          </div>
        </header>

        <section id="selected-work" className={styles.section} aria-labelledby="work-heading">
          <h2 id="work-heading">Selected work</h2>
          <div className={styles.projects}>
            {projects.map((project) => (
              <article className={styles.project} key={project.href}>
                <p className={styles.category}>{project.category}</p>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                {project.href.startsWith("/") ? (
                  <Link className={styles.inlineLink} href={project.href}>
                    {project.action}
                  </Link>
                ) : (
                  <a className={styles.inlineLink} href={project.href}>
                    {project.action}
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="background-heading">
          <h2 id="background-heading">Background</h2>
          <div className={styles.background}>
            <BackgroundList title="Prior roles" items={experience} />
            <BackgroundList title="Education" items={education} />
            <BackgroundList title="Publications, research, and media" items={publications} />
            <BackgroundList title="Awards" items={awards} />
            <BackgroundList title="Clubs & memberships" items={memberships} />
          </div>
        </section>

        <section className={styles.section} aria-labelledby="photos-heading">
          <h2 id="photos-heading">Photos</h2>
          <div className={styles.galleries}>
            <PhotoCarousel photos={lifePhotos} label="Photos from life and work" />
            <PhotoCarousel photos={catPhotos} label="Photos of a black cat" />
          </div>
        </section>

        <footer className={styles.footer}>
          <span>{name}</span>
          <Link className={styles.inlineLink} href="/">Code with Brett classroom site</Link>
        </footer>
      </div>
    </main>
  );
}
