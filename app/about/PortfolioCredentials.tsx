import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  mediaById,
  requireRecord,
  type PortfolioLink,
} from "../lib/brett-portfolio/catalog";
import "./portfolio-credentials.css";

function ReferenceLink({ link }: { link: PortfolioLink }) {
  return (
    <a className="credential-reference" href={link.url}>
      {link.label} <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}

export function EducationFoundation() {
  const masters = requireRecord("education-ms");
  const bachelors = requireRecord("education");
  const campus = mediaById[bachelors.media];

  return (
    <section
      className="education-foundation"
      id="education-foundation"
      aria-labelledby="education-foundation-title"
    >
      <div className="foundation-heading">
        <h3 id="education-foundation-title">
          Education &amp; research foundation
        </h3>
        <p>University of Massachusetts Dartmouth</p>
      </div>
      <div className="foundation-academics">
        <dl className="foundation-degrees">
          <div>
            <dt>
              {masters.title} <span>{masters.date}</span>
            </dt>
            <dd>
              Graduate research in intelligent advising and decision support.
            </dd>
          </div>
          <div>
            <dt>
              {bachelors.title} <span>{bachelors.date}</span>
            </dt>
            <dd>Software Engineering concentration, cum laude.</dd>
          </div>
        </dl>
        <a className="credential-reference" href="#recognition">
          Explore the iHANDs research <ArrowDown size={15} aria-hidden="true" />
        </a>
      </div>
      {campus ? (
        <figure className="foundation-campus">
          <img
            src={campus.file}
            srcSet={campus.renditions
              ?.map(({ file, width }) => `${file} ${width}w`)
              .join(", ")}
            sizes="(max-width: 680px) calc(100vw - 72px), 250px"
            width={campus.width}
            height={campus.height}
            alt={campus.alt}
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            {campus.source ? (
              <a href={campus.source}>{campus.credit}</a>
            ) : (
              campus.credit
            )}
          </figcaption>
        </figure>
      ) : null}
    </section>
  );
}

export function ResearchChapter() {
  const paper = requireRecord("ihands");
  const patent = requireRecord("curai-patent");
  const presentations = ["academic-event-7", "academic-event-6"].map(
    requireRecord,
  );

  return (
    <section
      className="research-chapter chapter"
      id="recognition"
      aria-labelledby="research-title"
    >
      <div className="inner">
        <header className="chapter-head">
          <h2 id="research-title">
            Research<span className="period">.</span>
          </h2>
        </header>
        <div className="publication-layout">
          <article
            className="featured-publication"
            aria-labelledby="ihands-title"
          >
            <p className="eyeline">
              {paper.context} · {paper.date}
            </p>
            <h3 id="ihands-title">{paper.title}</h3>
            <p className="publication-authors">
              <strong>Brett Hannan</strong>, Xiaoqin Zhang, and Kristen Sethares
            </p>
            <p className="publication-abstract">
              I was first author on this paper. Our prototype used context from
              electronic health records to guide its search, then combined
              evidence from the web and a medical knowledge base to support
              decisions under uncertainty.
            </p>
            <div className="credential-references">
              {paper.links.map((link) => (
                <ReferenceLink key={link.url} link={link} />
              ))}
            </div>
          </article>
          <div className="publication-notes">
            <article
              className="research-citation"
              aria-labelledby="patent-citation-title"
            >
              <p className="eyeline">Research citation</p>
              <h3 id="patent-citation-title">{patent.context}</h3>
              <p>
                Curai’s 2024 patent, <cite>Ensemble machine learning systems and methods</cite>,
                lists the iHANDs paper in its references.
              </p>
              <ReferenceLink link={patent.links[0]} />
            </article>
            <section
              className="research-presentations"
              aria-labelledby="research-presentations-title"
            >
              <h3 id="research-presentations-title">Earlier presentations</h3>
              <ul>
                {presentations.map((record) => (
                  <li key={record.id}>
                    <span>{record.date}</span>
                    <p>{record.context}</p>
                    <small>{record.status}</small>
                  </li>
                ))}
              </ul>
              <ReferenceLink link={presentations[0].links[0]} />
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HonorsChapter() {
  const awards = ["first-award", "business"].map(requireRecord);
  const ambassadors = ["makey", "amazon", "lego", "magicschool"].map(
    requireRecord,
  );

  return (
    <section
      className="honors-chapter chapter"
      id="honors"
      aria-labelledby="honors-title"
    >
      <div className="inner">
        <header className="chapter-head">
          <h2 id="honors-title">
            Honors<span className="period">.</span>
          </h2>
        </header>
        <div className="recognition-grid">
          {awards.map((award) => (
            <article key={award.id} data-asset-slot={award.assetSlot}>
              <p className="eyeline">{award.date}</p>
              <h3>{award.title}</h3>
              <p>{award.description}</p>
              <ReferenceLink link={award.links[0]} />
            </article>
          ))}
        </div>
        <section className="ambassador-index" aria-labelledby="ambassador-title">
          <h3 id="ambassador-title">Ambassadorships</h3>
          <ol>
            {ambassadors.map((record) => (
              <li key={record.id}>
                <span>{record.date}</span>
                <ReferenceLink
                  link={{ url: record.links[0].url, label: record.title }}
                />
              </li>
            ))}
          </ol>
        </section>
      </div>
    </section>
  );
}
