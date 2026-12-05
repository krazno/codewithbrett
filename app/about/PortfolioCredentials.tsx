import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  mediaById,
  requireRecord,
  type PortfolioLink,
} from "../lib/brett-portfolio/catalog";
import "./portfolio-credentials.css";

function ReferenceLink({ link, target }: { link: PortfolioLink; target: string }) {
  return (
    <a className="credential-reference" href={link.url} data-portfolio-target={target}>
      {link.label} <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}

function SourceDisclosure({
  links,
  target,
}: {
  links: readonly PortfolioLink[];
  target: string;
}) {
  if (!links.length) return null;

  return (
    <details className="secondary-sources credential-sources">
      <summary data-portfolio-target={`${target}-sources`}>
        Additional sources
      </summary>
      <ul>
        {links.map((link, index) => (
          <li key={link.url}>
            <ReferenceLink link={link} target={`${target}-reference-${index + 1}`} />
          </li>
        ))}
      </ul>
    </details>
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
        <h3 id="education-foundation-title">Academic foundation</h3>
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
              <a href={campus.source} data-portfolio-target="umass-campus-credit">
                {campus.credit}
              </a>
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
  const paperLink = paper.links.find(({ url }) =>
    url.startsWith("https://doi.org/"),
  );
  const publicationLink = paper.links.find(({ url }) =>
    url.startsWith("https://openalex.org/"),
  );
  const paperSources = paper.links.filter(
    (link) => link !== paperLink && link !== publicationLink,
  );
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
          <div>
            <h2 id="research-title">
              Research<span className="chapter-period" aria-hidden="true" />
            </h2>
            <p className="research-intro">
              Research into how intelligent systems evaluate evidence and support
              decisions.
            </p>
          </div>
        </header>
        <div className="publication-layout">
          <article
            className="featured-publication"
            aria-labelledby="ihands-title"
          >
            <p className="eyeline">IEEE/WIC/ACM · {paper.date}</p>
            <h3>Building AI that reasons with incomplete evidence</h3>
            <p className="publication-title" id="ihands-title">
              <cite>{paper.title}</cite>
            </p>
            <p className="publication-authors">
              <strong>Brett Hannan</strong>, Xiaoqin Zhang, and Kristen Sethares
            </p>
            <p className="publication-abstract">
              As first author, I studied how an intelligent advising agent could
              support decisions with incomplete evidence. The agent uses electronic
              health record context to find and combine evidence from the web and a
              medical knowledge base, weighing each source’s reliability.
            </p>
            <div className="credential-references publication-actions">
              {paperLink ? (
                <ReferenceLink
                  link={{ ...paperLink, label: "Read the iHANDs paper" }}
                  target="ihands-paper"
                />
              ) : null}
              {publicationLink ? (
                <ReferenceLink
                  link={{
                    ...publicationLink,
                    label: "View the publication record",
                  }}
                  target="ihands-publication-record"
                />
              ) : null}
            </div>
            <SourceDisclosure links={paperSources} target="ihands" />
          </article>
          <div className="publication-notes">
            <article
              className="research-citation"
              aria-labelledby="patent-citation-title"
            >
              <p className="eyeline">Research citation</p>
              <h3 id="patent-citation-title">{patent.context}</h3>
              <p>
                Curai’s {patent.date} patent,{" "}
                <cite>Ensemble machine learning systems and methods</cite>,
                cites the iHANDs paper.
              </p>
              <ReferenceLink
                link={{ ...patent.links[0], label: "Read the patent references" }}
                target="curai-patent-references"
              />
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
              <ReferenceLink
                link={presentations[0].links[0]}
                target="research-presentations-source"
              />
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HonorsChapter() {
  const awards = [
    {
      record: requireRecord("business"),
      note: "The South Florida Science Center and Aquarium honored my work on The Greene School’s early-childhood STEM programming.",
    },
    {
      record: requireRecord("first-award"),
      note: "I shared the 2024 coaching award with Peter Valastro.",
    },
  ];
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
            Honors<span className="chapter-period" aria-hidden="true" />
          </h2>
        </header>
        <div className="recognition-grid">
          {awards.map(({ record, note }) => (
            <article key={record.id} data-asset-slot={record.assetSlot}>
              <p className="eyeline">{record.date}</p>
              <h3>{record.title}</h3>
              <p>{note}</p>
              <ReferenceLink link={record.links[0]} target={`${record.id}-source-1`} />
              <SourceDisclosure links={record.links.slice(1)} target={record.id} />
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
                  target={`${record.id}-source-1`}
                />
              </li>
            ))}
          </ol>
        </section>
      </div>
    </section>
  );
}
