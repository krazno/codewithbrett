import {
  inCategory,
  mediaById,
  requireRecord,
  type PortfolioRecord,
  type PortfolioMedia,
} from "../lib/brett-portfolio/catalog";
import imageSlots from "../lib/brett-portfolio/slots.json";
import settings from "../lib/brett-portfolio/settings.json";
import Archive from "./Archive";
import ContactPhotos from "./ContactPhotos";
import ExperienceTimeline from "./ExperienceTimeline";
import HeroTitle from "./HeroTitle";
import {
  EducationFoundation,
  HonorsChapter,
  ResearchChapter,
} from "./PortfolioCredentials";
import SpeakingSection from "./SpeakingSection";
import contactPhotos from "./contact-photos.json";

const navigation = [
  ["Experience", "#experience"],
  ["Speaking", "#conferences"],
  ["Research", "#recognition"],
  ["Archive", "#archive"],
  ["Contact", "#contact"],
] as const;
const nav = () =>
  navigation.map(([label, url]) => (
    <a href={url} key={url}>
      {label}
    </a>
  ));
function Links({ record }: { record: PortfolioRecord }) {
  if (!record.links.length) return null;
  return (
    <div className="source-links">
      {record.links.map((l) => (
        <a key={l.url} href={l.url}>
          {l.label}
          <i className="arrow-ne" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
function renditionSet(asset: PortfolioMedia) {
  return asset.renditions
    ?.map((item) => item.file + " " + item.width + "w")
    .join(", ");
}
function Picture({
  asset,
  eager = false,
  decorative = false,
  sizes = "(max-width: 680px) 93vw, 52vw",
}: {
  asset: PortfolioMedia;
  eager?: boolean;
  decorative?: boolean;
  sizes?: string;
}) {
  return (
    <img
      src={asset.file}
      srcSet={renditionSet(asset)}
      sizes={sizes}
      alt={decorative ? "" : asset.alt}
      width={asset.width}
      height={asset.height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      style={{ objectPosition: asset.position }}
    />
  );
}
function Media({
  id,
  slot,
  kind = "",
  eager = false,
  sizes,
}: {
  id: string;
  slot: string;
  kind?: string;
  eager?: boolean;
  sizes?: string;
}) {
  const asset = mediaById[id];
  if (!asset) return null;
  return (
    <a
      className={"zoom-link " + kind}
      href={asset.file}
      data-open-media=""
      data-asset-slot={slot}
      data-caption={asset.caption}
      data-credit={asset.credit}
      data-source={asset.source}
      aria-label={"Enlarge image: " + asset.alt}
    >
      <Picture asset={asset} eager={eager} sizes={sizes} />
      <span className="expand-mark" aria-hidden="true">
        +
      </span>
    </a>
  );
}
function RecordImages({ record }: { record: PortfolioRecord }) {
  const assets = Object.entries(record.mediaSlots ?? {}).filter(
    ([, id]) => id !== record.media && Boolean(mediaById[id]),
  );
  if (!assets.length) return null;
  return (
    <div className="output-images">
      {assets.map(([slot, id]) => (
        <figure key={slot}>
          <Media id={id} slot={slot} />
          <figcaption>{mediaById[id].caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
function SchoolTitleArt({
  record,
  mobile = false,
}: {
  record: PortfolioRecord;
  mobile?: boolean;
}) {
  const asset = mediaById[record.media];
  return (
    <div
      aria-hidden={mobile || undefined}
      className={`school-title-art school-${record.id}${asset ? " school-has-photo" : ""}${mobile ? " school-title-mobile" : ""}`}
    >
      {asset ? <Picture asset={asset} decorative /> : null}
      {!mobile && record.location ? <span>{record.location}</span> : null}
      <strong>{record.title}</strong>
    </div>
  );
}
function SchoolStory() {
  const steps = [
    {
      id: "ursuline",
      title: "Teaching students to think in systems",
      specialties: "AP Computer Science · Honors Calculus · Computational Thinking",
      detail: [
        "My classes connect advanced mathematics with the logic and precision of software engineering. I teach students to reason computationally and tackle problems without obvious answers.",
      ],
    },
    {
      id: "centner",
      title: "Leading an entrepreneurial school",
      specialties: "Executive School Leadership · AI Strategy · Competitive Robotics",
      detail: [
        "I taught physics and co-coached FIRST LEGO League with Peter Valastro, putting engineering design, computational thinking, and robotics into practice.",
      ],
    },
    {
      id: "greene",
      title: "Building a school from the ground up",
      specialties: "Founding Leadership · Institutional Strategy · Technology & Innovation",
      detail: [
        "As Chief Innovation Officer and Assistant Head of School, I helped shape academic strategy and developed programs that connected technology with classroom learning.",
        "In 2018, I received the Business Visionary Award from the South Florida Science Center and Aquarium for our early-childhood STEM programming.",
      ],
    },
    {
      id: "sage",
      title: "Building a STEAM program for gifted learners",
      specialties: "Curriculum Design · Makerspace Development · K–8 Technology Leadership",
      detail: [
        "Through the school’s iSTEAM initiative, I connected computer science, engineering, and hands-on fabrication so students could design and build with the tools they were learning.",
      ],
    },
  ];
  return (
    <section
      className="story chapter"
      id="experience"
      aria-labelledby="school-title"
    >
      <div className="inner">
        <p className="eyeline">Experience</p>
        <h2 id="school-title">
          Schools &amp; engineering<span className="period">.</span>
        </h2>
        <div className="story-intro">
          <p className="career-intro">
            Before leading schools, I engineered software for financial
            institutions, naval operations, and universities. I brought that
            experience into education, helping launch a school, lead academic
            teams, and build programs in computer science, AI, robotics, and
            advanced mathematics.
          </p>
          <p className="career-thesis">
            I didn’t leave engineering behind. I brought it into education.
          </p>
        </div>
        {imageSlots["02"].current && mediaById[imageSlots["02"].current] ? (
          <div className="about-photo">
            <Media id={imageSlots["02"].current} slot="02" />
          </div>
        ) : null}
        <div className="story-grid">
          <div className="story-stage" aria-hidden="true">
            {steps.map((step, i) => {
              const r = requireRecord(step.id);
              return (
                <figure
                  key={r.id}
                  className="scene"
                  data-scene={step.id}
                  data-active={i === 0 ? "true" : "false"}
                >
                  <SchoolTitleArt record={r} />
                  <figcaption>{r.context}</figcaption>
                </figure>
              );
            })}
          </div>
          <div className="story-steps">
            {steps.map((step) => {
              const r = requireRecord(step.id);
              return (
                <article
                  className="career"
                  key={r.id}
                  data-step={r.id}
                  id={"role-" + r.id}
                >
                  <SchoolTitleArt record={r} mobile />
                  <p className="eyeline career-school-name">{r.title}</p>
                  {r.location ? <p className="career-meta">{r.location}</p> : null}
                  <p className="eyeline career-specialties">{step.specialties}</p>
                  <h3>{step.title}</h3>
                  <p className="role">{r.context}</p>
                  <div className="career-copy">
                    <p>{r.description}</p>
                    {step.detail.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                  <Links record={r} />
                  <RecordImages record={r} />
                </article>
              );
            })}
          </div>
        </div>
        <EducationFoundation />
        <ExperienceTimeline
          records={inCategory("Schools").filter(
            (r) => !steps.some((s) => s.id === r.id),
          )}
          renderPhoto={(r) =>
            r.media && mediaById[r.media] ? (
              <Media id={r.media} slot={r.assetSlot} />
            ) : null
          }
          renderSupportingContent={(r) => (
            <>
              <Links record={r} />
              <RecordImages record={r} />
            </>
          )}
        />
      </div>
    </section>
  );
}
const pressFeatures = [
  {
    id: "interview",
    outlet: "WPBF 25",
    type: "Interview",
    linkLabel: "Read the WPBF interview",
  },
  {
    id: "business",
    outlet: "Palm Beach Society",
    type: "Award coverage",
    linkLabel: "Read the award coverage",
  },
  {
    id: "laser-slides",
    outlet: "Prezi",
    type: "Presentation",
    linkLabel: "Open the laser cutting slides",
  },
] as const;

function PressSection() {
  const release = requireRecord("press-hour-2016");
  const sculley = contactPhotos[0];
  return (
    <section className="media chapter" id="media" aria-labelledby="media-title">
      <div className="inner">
        <header className="chapter-head">
          <h2 id="media-title">
            Press &amp; media<span className="period">.</span>
          </h2>
          <a
            className="plain-link"
            href="#archive-media"
            data-category-jump="Media"
          >
            Browse media records <i className="arrow-se" aria-hidden="true" />
          </a>
        </header>
        <article className="press-lead" data-asset-slot={release.assetSlot}>
          <figure>
            <img
              src={sculley.file}
              srcSet={sculley.renditions
                .map(({ file, width }) => `${file} ${width}w`)
                .join(", ")}
              sizes="(max-width: 680px) 90vw, 38vw"
              alt=""
              width={sculley.width}
              height={sculley.height}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: sculley.position }}
            />
            <figcaption>{sculley.alt} Photo courtesy of Brett Hannan.</figcaption>
          </figure>
          <div className="press-lead-copy">
            <p className="eyeline">PRWeb · December 2016</p>
            <h3>{release.title}</h3>
            <p className="press-description">{release.description}</p>
            <Links record={release} />
          </div>
        </article>
        <div className="press-grid">
          {pressFeatures.map(({ id, outlet, type, linkLabel }) => {
            const record = requireRecord(id);
            return (
              <article
                key={id}
                className="press-feature"
                data-asset-slot={record.assetSlot}
              >
                <p className="eyeline">{type}</p>
                <p className="press-outlet">{outlet}</p>
                <h3>{record.title}</h3>
                <p className="press-description">{record.description}</p>
                <a className="plain-link" href={record.links[0].url}>
                  {linkLabel} <i className="arrow-ne" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
function Viewer() {
  return (
    <dialog data-viewer="" aria-labelledby="bh-viewer-caption">
      <div className="viewer-frame">
        <header>
          <button type="button" data-back="" aria-label="Previous image">
            ←
          </button>
          <button type="button" data-forward="" aria-label="Next image">
            →
          </button>
          <button type="button" data-magnify="" aria-pressed="false">
            Zoom
          </button>
          <button
            type="button"
            className="close"
            data-close=""
            aria-label="Close image viewer"
            autoFocus
          >
            Close ×
          </button>
        </header>
        <div className="viewer-stage">
          <img data-viewer-image="" alt="" />
        </div>
        <footer>
          <p id="bh-viewer-caption" data-viewer-caption="" aria-live="polite">
            Portfolio photograph
          </p>
          <span data-viewer-credit="" />
          <a data-viewer-source="" hidden>
            View source
          </a>
        </footer>
      </div>
    </dialog>
  );
}
export default function Portfolio() {
  const hero = mediaById.portrait;
  const roles = ["Software engineer.", "Educator.", "School leader."];
  return (
    <div className="bhv2" id="top" lang="en-US">
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <header className="topbar">
        <div className="inner top-inner">
          <a href="#top" className="brand">
            <span className="brandmark" aria-hidden="true" />
            Brett Hannan
          </a>
          <nav aria-label="Main navigation">{nav()}</nav>
          <details className="mobile-menu">
            <summary>Menu</summary>
            <nav aria-label="Mobile navigation">{nav()}</nav>
          </details>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        <section className="cover" aria-labelledby="cover-title">
          <div className="inner cover-layout">
            <div className="cover-type">
              <HeroTitle />
              <p className="roles">{roles.join(" ")}</p>
              <p className="lede">
                From enterprise software and applied AI research to
                founding-school leadership and national conference
                presentations, I build the systems, programs and learning
                experiences that connect technology with education.
              </p>
              <div className="hero-actions">
                <a className="solid" href="#experience">
                  Explore experience{" "}
                  <span aria-hidden="true">↓</span>
                </a>
                <a className="ghost" href="#conferences">
                  Speaking &amp; research{" "}
                  <i className="arrow-se" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="portrait-art">
              <a
                className="portrait-window"
                href={hero.file}
                data-open-media=""
                data-asset-slot="01"
                data-caption={hero.caption}
                data-credit={hero.credit}
                data-source={hero.source}
                aria-label="Enlarge Brett Hannan’s portrait"
              >
                <img
                  className="cover-portrait"
                  src={hero.file}
                  srcSet={renditionSet(hero)}
                  sizes="(max-width: 680px) 40vw, (max-width: 1050px) 43vw, 416px"
                  width={hero.width}
                  height={hero.height}
                  alt={hero.alt}
                  style={{ objectPosition: hero.position }}
                  fetchPriority="high"
                />
              </a>
            </div>
          </div>
        </section>
        <SchoolStory />
        <SpeakingSection renderLinks={(record) => <Links record={record} />} />
        <ResearchChapter />
        <HonorsChapter />
        <section
          className="sites chapter"
          id="guides"
          aria-labelledby="guides-title"
        >
          <div className="inner">
            <header className="chapter-head">
              <div>
                <p className="eyeline">Independent software</p>
                <h2 id="guides-title">
                  New England field guides<span className="period">.</span>
                </h2>
                <p className="guide-intro">
                  I built these free public guides to connect people with local
                  farms and places to swim across New England.
                </p>
              </div>
            </header>
            <div className="sitegrid reviewed-guides">
              {["farm-guide", "swim-guide"].map((id) => {
                const r = requireRecord(id);
                return (
                  <article key={id}>
                    <div className="browser-frame">
                      <span aria-hidden="true" />
                      <span>
                        {new URL(r.links[0].url).hostname.replace(/^www\./, "")}
                      </span>
                    </div>
                    {r.media ? (
                      <Media id={r.media} slot={r.assetSlot} />
                    ) : (
                      <p className="guide-title-fallback">{r.title}</p>
                    )}
                    <h3>{r.title}</h3>
                    <p>{r.description}</p>
                    <Links record={r} />
                  </article>
                );
              })}
            </div>
          </div>
        </section>
        <PressSection />
        <Archive Media={Media} Links={Links} RecordImages={RecordImages} />
        <section
          className="contact"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="inner contact-grid">
            <div>
              <p className="eyeline">Speaking &amp; collaboration</p>
              <h2 id="contact-title">
                Get in touch<span className="period">.</span>
              </h2>
            </div>
            <div>
              <p>
                Planning a faculty workshop, a student program, or a conference?
                Tell me who it’s for and what you want people to leave able to
                do.
              </p>
              <div className="contact-actions">
                <a className="solid" href={`mailto:${settings.email}`}>
                  Email about speaking or collaboration
                </a>
                <a className="plain-link" href={settings.contact}>
                  Connect on LinkedIn{" "}
                  <i className="arrow-ne" aria-hidden="true" />
                </a>
              </div>
              <p className="school-contact">
                For school-related questions, use my{" "}
                <a href={requireRecord("ursuline").links[0].url}>
                  Ursuline Academy faculty profile
                </a>.
              </p>
            </div>
          </div>
          <ContactPhotos />
        </section>
      </main>
      <footer className="footer">
        <div className="inner">
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
      <Viewer />
    </div>
  );
}
