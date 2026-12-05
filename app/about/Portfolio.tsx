import {
  inCategory,
  mediaById,
  requireRecord,
  type PortfolioRecord,
  type PortfolioMedia,
} from "../lib/brett-portfolio/catalog";
import imageSlots from "../lib/brett-portfolio/slots.json";
import settings from "../lib/brett-portfolio/settings.json";
import { BRETT_COURSE_LIST } from "../lib/site";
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
const guideFeatures = [
  {
    id: "farm-guide",
    description: "Find pick-your-own farms, farm stands, and farmers markets by town, crop, or season.",
  },
  {
    id: "swim-guide",
    description: "Find swimming holes, waterfalls, and lake beaches with notes on parking, water access, and local rules.",
  },
] as const;
const nav = () =>
  navigation.map(([label, url]) => (
    <a href={url} key={url}>
      {label}
    </a>
  ));
function Links({
  record,
  primary,
}: {
  record: PortfolioRecord;
  primary?: { index?: number; label?: string };
}) {
  if (!record.links.length) return null;
  const sourceLink = ({ url, label }: PortfolioRecord["links"][number]) => (
    <a
      key={url}
      href={url}
      data-portfolio-target={`${record.id}-source-${record.links.findIndex((link) => link.url === url) + 1}`}
    >
      {label}
      <i className="arrow-ne" aria-hidden="true" />
    </a>
  );
  if (primary) {
    const mainLink = record.links[primary.index ?? 0] ?? record.links[0];
    const otherLinks = record.links.filter((link) => link !== mainLink);
    return (
      <div className="source-links source-links-priority">
        {sourceLink({ ...mainLink, label: primary.label ?? mainLink.label })}
        {otherLinks.length ? (
          <details className="secondary-sources">
            <summary data-portfolio-target={`${record.id}-sources`}>Additional sources</summary>
            <div className="source-links">{otherLinks.map(sourceLink)}</div>
          </details>
        ) : null}
      </div>
    );
  }
  return (
    <div className="source-links">
      {record.links.map(sourceLink)}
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
  decorative = false,
  sizes = "(max-width: 680px) 93vw, 52vw",
}: {
  asset: PortfolioMedia;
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
      loading="lazy"
      decoding="async"
      style={{ objectPosition: asset.position }}
    />
  );
}
function Media({
  id,
  slot,
  sizes,
}: {
  id: string;
  slot: string;
  sizes?: string;
}) {
  const asset = mediaById[id];
  if (!asset) return null;
  return (
    <div className="media-frame" data-asset-slot={slot}>
      <Picture asset={asset} sizes={sizes} />
    </div>
  );
}

function ImageCredits() {
  return (
    <details className="image-credits">
      <summary data-portfolio-target="image-credits">Image credits</summary>
      <dl>
        {Object.values(mediaById).map(({ id, caption, credit, source }) => (
          <div key={id}>
            <dt>{id === "portrait" ? "Portrait" : caption}</dt>
            <dd>
              {source ? (
                <a href={source} data-portfolio-target={`image-credit-${id}`}>
                  {credit}
                </a>
              ) : credit}
            </dd>
          </div>
        ))}
      </dl>
    </details>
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
      title: "Where code meets calculus",
      description: `I teach ${BRETT_COURSE_LIST}, connecting rigorous mathematics with software design, testing, and computational thinking.`,
      action: "View my Ursuline faculty profile",
    },
    {
      id: "centner",
      title: "Leading a school and advancing AI",
      description: "I led academic operations, directed AI and emerging technology initiatives, and taught physics. I coached FIRST LEGO League alongside Peter Valastro.",
      action: "Explore Centner’s robotics program",
    },
    {
      id: "greene",
      title: "Building a school from day one",
      description: "As part of the founding team, I built the school’s technology infrastructure and learning spaces, recruited teachers, and developed its computer science and robotics programs. My leadership also extended to academic strategy.",
      action: "Read the school’s founding story",
    },
    {
      id: "sage",
      title: "Building a lab and makerspace for gifted learners",
      description: "I developed a K–8 computer science curriculum for gifted learners, built a computational science lab and makerspace, and led technology operations for a school community of more than 300. Through iSTEAM, I connected coding, engineering, and fabrication in hands-on projects.",
      action: "Explore the iSTEAM initiative",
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
          Schools &amp; engineering<span className="chapter-period" aria-hidden="true" />
        </h2>
        <div className="story-intro">
          <p className="career-intro">
            Before leading schools, I developed software for financial
            reporting, naval training, and university operations.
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
                  <h3 aria-label={`${r.title}. ${step.title}`}>{step.title}</h3>
                  <p className="role">{r.context}</p>
                  <div className="career-copy">
                    <p>{step.description}</p>
                    {r.id === "greene" ? (
                      <p className="career-recognition">
                        In 2018, I received the{" "}
                        <a href="#record-business">Business Visionary Award</a>{" "}
                        from the South Florida Science Center and Aquarium for
                        our work in early childhood STEM education.
                      </p>
                    ) : null}
                  </div>
                  <Links record={r} primary={{ label: step.action }} />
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
    linkLabel: "Read the WPBF interview",
  },
  {
    id: "business",
    outlet: "Palm Beach Society",
    linkLabel: "Read the award coverage",
  },
  {
    id: "laser-slides",
    outlet: "Prezi",
    linkLabel: "View the laser-cutting presentation",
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
            Press &amp; media<span className="chapter-period" aria-hidden="true" />
          </h2>
          <a
            className="plain-link"
            href="#archive-media"
            data-category-jump="Media"
          >
            Browse coverage and presentations <i className="arrow-se" aria-hidden="true" />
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
            <h3>{release.title}</h3>
            <p className="press-meta">
              <strong>PRWeb</strong>
              <span>December 2016</span>
            </p>
            <p className="press-description">{release.description}</p>
            <Links record={release} primary={{}} />
          </div>
        </article>
        <div className="press-grid">
          {pressFeatures.map(({ id, outlet, linkLabel }) => {
            const record = requireRecord(id);
            return (
              <article
                key={id}
                className="press-feature"
                data-asset-slot={record.assetSlot}
              >
                <h3>{record.title}</h3>
                <p className="press-meta">
                  <strong>{outlet}</strong>
                  <span>{record.date}</span>
                </p>
                <p className="press-description">
                  {id === "business"
                    ? "Palm Beach Society covered the 2018 STEM Innovation Awards ceremony."
                    : record.description}
                </p>
                <a
                  className="plain-link"
                  href={record.links[0].url}
                  data-portfolio-target={`${record.id}-source-1`}
                >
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
export default function Portfolio() {
  const hero = mediaById.portrait;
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
              <p className="roles">Software engineer. School leader. Educator.</p>
              <p className="lede">
                I’ve built enterprise software, helped launch schools, and led
                academic teams. My work connects software, AI research,
                robotics, and education.
              </p>
              <div className="hero-actions">
                <a className="solid" href="#experience">
                  Explore experience{" "}
                  <span aria-hidden="true">↓</span>
                </a>
                <a className="ghost" href="#conferences">
                  Explore speaking{" "}
                  <i className="arrow-se" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="portrait-art">
              <div className="portrait-window" data-asset-slot="01">
                <img
                  className="cover-portrait"
                  src={hero.file}
                  srcSet={renditionSet(hero)}
                  sizes="(max-width: 680px) 40vw, (max-width: 1050px) 43vw, 416px"
                  width={hero.width}
                  height={hero.height}
                  alt="Portrait of Brett Hannan"
                  style={{ objectPosition: hero.position }}
                  fetchPriority="high"
                />
              </div>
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
                  New England field guides<span className="chapter-period" aria-hidden="true" />
                </h2>
                <p className="guide-intro">
                  Beyond the classroom, I develop free, searchable guides to
                  New England farms, markets, waterfalls, and swimming spots.
                </p>
              </div>
            </header>
            <div className="sitegrid reviewed-guides">
              {guideFeatures.map(({ id, description }) => {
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
                    <p>{description}</p>
                    <Links
                      record={r}
                      primary={id === "farm-guide" ? { index: 1 } : {}}
                    />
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
                Let’s build what comes next<span className="chapter-period" aria-hidden="true" />
              </h2>
            </div>
            <div>
              <p>
                Planning a conference session, faculty workshop, or school
                program? Tell me who it’s for and what you’d like participants
                to take away.
              </p>
              <div className="contact-actions">
                <a className="solid" href={`mailto:${settings.email}`}>
                  Email me about speaking
                </a>
                <a className="plain-link" href={settings.contact}>
                  Connect on LinkedIn{" "}
                  <i className="arrow-ne" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
          <ContactPhotos />
        </section>
      </main>
      <footer className="footer">
        <div className="inner">
          <ImageCredits />
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
