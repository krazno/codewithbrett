import {
  categories,
  inCategory,
  mediaById,
  records,
  requireRecord,
  type PortfolioRecord,
  type PortfolioMedia,
} from "../lib/brett-portfolio/catalog";
import imageSlots from "../lib/brett-portfolio/slots.json";
import settings from "../lib/brett-portfolio/settings.json";
import ContactPhotos from "./ContactPhotos";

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
function archiveCategoryLabel(category: string) {
  return category === "Schools" ? "Schools and Industries" : category;
}
function Links({ record }: { record: PortfolioRecord }) {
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
}: {
  asset: PortfolioMedia;
  eager?: boolean;
  decorative?: boolean;
}) {
  return (
    <img
      src={asset.file}
      srcSet={renditionSet(asset)}
      sizes="(max-width: 680px) 93vw, 52vw"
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
}: {
  id: string;
  slot: string;
  kind?: string;
  eager?: boolean;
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
      <Picture asset={asset} eager={eager} />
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
function Art({ r, label = r.art }: { r: PortfolioRecord; label?: string }) {
  return (
    <div
      className={
        "record-art art-" + r.category.toLowerCase().replace(/[^a-z]+/g, "-")
      }
      data-asset-slot={r.assetSlot}
      aria-hidden="true"
    >
      <span>{label}</span>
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
      className={`school-title-art school-${record.id}${asset ? " school-has-photo" : ""}${mobile ? " school-title-mobile" : ""}`}
    >
      {asset ? <Picture asset={asset} decorative /> : null}
      {mobile ? null : <span>{record.location}</span>}
      <strong>{record.title}</strong>
    </div>
  );
}
function SchoolStory() {
  const steps = [
    { id: "ursuline", title: "Teaching computer science and calculus" },
    { id: "centner", title: "Leading a school and a robotics team" },
    { id: "greene", title: "Building a school from the start" },
    { id: "sage", title: "Building a K–8 technology program" },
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
        <p className="career-intro">
          Before leading school programs, I built software for financial
          reporting, national defense, and university operations. Four schools
          gave me the chance to put that experience to work as a teacher and
          school leader.
        </p>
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
                  <p className="career-meta">
                    {[r.date, r.location].filter(Boolean).join(" · ")}
                  </p>
                  <h3>{step.title}</h3>
                  <p className="role">{r.context}</p>
                  <p>
                    <span data-nosnippet={r.id === "ursuline" ? "" : undefined}>
                      {r.description}
                    </span>
                  </p>
                  <Links record={r} />
                  <RecordImages record={r} />
                </article>
              );
            })}
          </div>
        </div>
        <details className="extras">
          <summary>
            Engineering, university teaching, and summer programs
          </summary>
          <div className="extra-grid">
            {inCategory("Schools")
              .filter((r) => !steps.some((s) => s.id === r.id))
              .map((r) => (
                <article key={r.id} data-asset-slot={r.assetSlot}>
                  {r.media && mediaById[r.media] ? (
                    <Media id={r.media} slot={r.assetSlot} />
                  ) : null}
                  <p className="career-meta">
                    {[r.date, r.location].filter(Boolean).join(" · ")}
                  </p>
                  <h3>{r.title}</h3>
                  <p className="role">{r.context}</p>
                  <p>{r.description}</p>
                  <Links record={r} />
                  <RecordImages record={r} />
                </article>
              ))}
          </div>
        </details>
      </div>
    </section>
  );
}
function Archive() {
  return (
    <section
      id="archive"
      className="archive chapter"
      aria-labelledby="archive-title"
    >
      <div className="inner">
        <header className="chapter-head">
          <div>
            <p className="eyeline">Roles, publications, and appearances</p>
            <h2 id="archive-title">
              The archive<span className="period">.</span>
            </h2>
          </div>
        </header>
        <div className="index-tools">
          <label htmlFor="bh-search">Search the archive</label>
          <div className="searchline">
            <input
              type="search"
              id="bh-search"
              placeholder="Try robotics, SITE, or Makey Makey"
              data-search=""
            />
            <button type="button" data-reset="" hidden>
              Clear filters
            </button>
          </div>
          <div
            className="filters"
            role="group"
            aria-label="Filter records by category"
          >
            {["All", ...categories].map((c) => (
              <button
                key={c}
                type="button"
                data-filter={c}
                aria-pressed={c === "All"}
              >
                {archiveCategoryLabel(c)}
              </button>
            ))}
          </div>
          <p className="count" data-count="" aria-live="polite">
            {records.length} records
          </p>
        </div>
        <p data-empty="" hidden>
          No records match. Try a different word or clear the filters.
        </p>
        {categories.map((c) => {
          const group = inCategory(c);
          return (
            <details
              key={c}
              data-group=""
              className="archive-group"
              id={"archive-" + c.toLowerCase().replace(/[^a-z]+/g, "-")}
            >
              <summary>
                <span>{archiveCategoryLabel(c)}</span>
                <span className="total">{group.length}</span>
              </summary>
              <ul className="records">
                {group.map((r) => (
                  <li
                    data-category={c}
                    data-index-row=""
                    key={r.id}
                    id={"record-" + r.id}
                    data-asset-slot={r.assetSlot}
                  >
                    <div className="index-art">
                      {r.media && mediaById[r.media] ? (
                        <Media id={r.media} slot={r.assetSlot} />
                      ) : (
                        <Art r={r} />
                      )}
                    </div>
                    <div>
                      <p className="record-meta">
                        {[r.date, r.context, r.location]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                      <h3>{r.title}</h3>
                      {r.status ? (
                        <p className="record-status">{r.status}</p>
                      ) : null}
                      {r.description ? <p>{r.description}</p> : null}
                      <Links record={r} />
                      <RecordImages record={r} />
                    </div>
                  </li>
                ))}
              </ul>
            </details>
          );
        })}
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
  const graduateDegree = requireRecord("education-ms");

  const talks = ["clic", "educon", "site-transfer"].map(requireRecord);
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
              <p className="eyeline">
                <span className="signal" aria-hidden="true" />
                <span data-nosnippet="">Dedham, Massachusetts</span>
              </p>
              <h1 id="cover-title">
                <span>Brett</span>{" "}
                <span>
                  Hannan
                  <span className="period" aria-hidden="true">
                    .
                  </span>
                </span>
              </h1>
              <p className="roles">{roles.join(" ")}</p>
              <p className="lede">
                I bring a software engineering background and more than 15 years
                in education to school leadership. I build programs in computer
                science, robotics, AI literacy, and digital fabrication.
              </p>
              <div className="hero-actions">
                <a className="solid" href="#experience">
                  Explore schools &amp; engineering{" "}
                  <span aria-hidden="true">↓</span>
                </a>
                <a className="ghost" href="#conferences">
                  View speaking engagements{" "}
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
              <div className="portrait-bottom">
                <span>Brett Michael Hannan</span>
                <a href="#contact">
                  Contact Brett <i className="arrow-ne" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
        <SchoolStory />
        <section
          className="talks chapter"
          id="conferences"
          aria-labelledby="speaking-title"
        >
          <div className="inner">
            <header className="chapter-head">
              <div>
                <p className="eyeline">Conferences &amp; workshops</p>
                <h2 id="speaking-title">
                  Speaking<span className="period">.</span>
                </h2>
              </div>
              <a
                className="plain-link"
                href="#archive-speaking"
                data-category-jump="Speaking"
              >
                Browse speaking records{" "}
                <i className="arrow-se" aria-hidden="true" />
              </a>
            </header>
            <div className="talkgrid">
              {talks.map((r) => (
                <article
                  className="talkcard"
                  data-asset-slot={r.assetSlot}
                  key={r.id}
                >
                  {r.media ? (
                    <Media id={r.media} slot={r.assetSlot} kind="talk-image" />
                  ) : (
                    <div className="talk-art" aria-hidden="true">
                      <span>{r.art}</span>
                    </div>
                  )}
                  <p className="talk-date">{r.date}</p>
                  <h3>{r.title}</h3>
                  <p>{r.context}</p>
                  {r.location ? <p className="meta">{r.location}</p> : null}
                  <Links record={r} />
                </article>
              ))}
            </div>
          </div>
        </section>
        <section
          className="evidence chapter"
          id="recognition"
          aria-labelledby="research-title"
        >
          <div className="inner">
            <header className="chapter-head">
              <div>
                <p className="eyeline">
                  Education, scholarship, and recognition
                </p>
                <h2 id="research-title">
                  Research &amp; honors<span className="period">.</span>
                </h2>
              </div>
            </header>
            <div className="credential">
              <p className="eyeline">University of Massachusetts Dartmouth</p>
              <p>
                <strong>{graduateDegree.title}</strong> · {graduateDegree.date}
              </p>
              <p>
                <strong>B.S. in Computer Science</strong> · Software Engineering
                concentration · Cum laude, 2011
              </p>
              <RecordImages record={requireRecord("education")} />
            </div>
            <div className="research-layout">
              <article className="paper">
                <p className="eyeline">IEEE/WIC/ACM · 2014</p>
                <h3>
                  AI decision support when the evidence is incomplete
                </h3>
                <p>
                  At UMass Dartmouth, I was first author on{" "}
                  <cite>
                    iHANDs: Intelligent Health Advising and Decision-Support
                    Agent
                  </cite>{" "}
                  with Xiaoqin Zhang and Kristen Sethares. Our prototype used
                  electronic health record context to guide its search, then
                  combined evidence from the web and a medical knowledge base.
                </p>
                <Links record={requireRecord("ihands")} />
              </article>
              <div className="honors">
                {[
                  "first-award",
                  "business",
                  "makey",
                  "amazon",
                  "lego",
                  "magicschool",
                ].map((id) => {
                  const r = requireRecord(id);
                  return (
                    <div key={id} data-asset-slot={r.assetSlot}>
                      <span>{r.date}</span>
                      <p>
                        {r.links[0] ? (
                          <a href={r.links[0].url}>{r.title}</a>
                        ) : (
                          r.title
                        )}
                        {id === "first-award" ? (
                          <small>
                            Shared the 2024 award with Peter Valastro
                          </small>
                        ) : null}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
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
                      <Art r={r} label={r.title} />
                    )}
                    <h3>{r.title}</h3>
                    <p>{r.description}</p>
                    <Links record={r} />
                  </article>
                );
              })}
            </div>
            <p className="map-attribution">
              Map data ©{" "}
              <a href="https://www.openstreetmap.org/copyright">
                OpenStreetMap contributors
              </a>
            </p>
          </div>
        </section>
        <section
          className="media chapter"
          id="media"
          aria-labelledby="media-title"
        >
          <div className="inner">
            <header className="chapter-head">
              <div>
                <p className="eyeline">
                  Professional coverage and presentations
                </p>
                <h2 id="media-title">
                  Press &amp; media<span className="period">.</span>
                </h2>
              </div>
              <a
                className="plain-link"
                href="#archive-media"
                data-category-jump="Media"
              >
                Browse media records{" "}
                <i className="arrow-se" aria-hidden="true" />
              </a>
            </header>
            <div className="pro-media">
              {["interview", "business", "laser-slides"].map((id) => {
                const r = requireRecord(id);
                return (
                  <article key={id} data-asset-slot={r.assetSlot}>
                    <p className="eyeline">
                      {id === "business"
                        ? "Award coverage"
                        : id === "interview"
                          ? "WPBF interview"
                          : "Professional presentation"}
                    </p>
                    <h3>{r.title}</h3>
                    <p>{r.description}</p>
                    {r.media && mediaById[r.media] ? (
                      <Media
                        id={r.media}
                        slot={r.assetSlot}
                        kind="press-image"
                      />
                    ) : null}
                    {id === "business" ? (
                      <a className="plain-link" href={r.links[0].url}>
                        Read the award coverage{" "}
                        <i className="arrow-ne" aria-hidden="true" />
                      </a>
                    ) : (
                      <Links record={r} />
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
        <Archive />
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
              <a className="solid" href={settings.contact}>
                Connect on LinkedIn{" "}
                <i className="arrow-ne" aria-hidden="true" />
              </a>
            </div>
          </div>
          <ContactPhotos />
        </section>
      </main>
      <footer className="footer">
        <div className="inner">
          <p>Brett Michael Hannan</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
      <Viewer />
    </div>
  );
}
