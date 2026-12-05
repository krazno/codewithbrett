import type { ComponentType } from "react";
import {
  categories,
  inCategory,
  mediaById,
  records,
  type Category,
  type PortfolioRecord,
} from "../lib/brett-portfolio/catalog";
import { BRETT_COURSE_LIST } from "../lib/site";
import {
  archiveIcons,
  PortfolioIcon,
  type PortfolioIconName,
} from "./PortfolioIcon";
import "./archive.css";

type RecordComponent = ComponentType<{ record: PortfolioRecord }>;
type RecordLinksComponent = ComponentType<{
  record: PortfolioRecord;
  primary?: { index?: number; label?: string };
}>;

const featuredRecords = new Set([
  "ursuline",
  "centner",
  "greene",
  "sage",
  "ihands",
  "first-award",
  "business",
]);

const genericContexts = new Set(["Engagements", "Grants", "Recognition"]);

const recordIcons: Partial<Record<string, PortfolioIconName>> = {
  ursuline: "school",
  centner: "school",
  greene: "school",
  sage: "school",
  "ap-reader": "file-search",
  hsrc: "code-xml",
  rbs: "circuit-board",
  nuwc: "circuit-board",
  research: "file-search",
  lab: "code-xml",
  navitas: "book-open",
  ihands: "file-text",
  "curai-patent": "quote",
  "academic-event-7": "presentation",
  amazon: "users-round",
  lego: "users-round",
  makey: "users-round",
  magicschool: "users-round",
  interview: "tv",
  "laser-slides": "presentation",
  "farm-guide": "sprout",
  "swim-guide": "waves",
  "honor-volunteer": "handshake",
};

const months = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
];

function categoryLabel(category: Category) {
  return category === "Schools" ? "Schools & engineering" : category;
}

function categoryId(category: Category) {
  return "archive-" + category.toLowerCase().replace(/[^a-z]+/g, "-");
}

function sortDate(date: string) {
  const year = Number(date.match(/\b(?:19|20)\d{2}\b/g)?.at(-1) ?? 0);
  const month = months.findIndex((name) => date.toLowerCase().includes(name));
  const day = month === -1
    ? 0
    : Number(date.toLowerCase().split(months[month])[1]?.match(/^\s+(\d{1,2})\b/)?.[1] ?? 0);
  return year * 10000 + (month + 1) * 100 + day;
}

function orderedRecords(category: Category, today: number) {
  const group = inCategory(category);
  if (category === "Schools" || category === "Websites") return group;

  return group.sort((left, right) => {
    const first = sortDate(left.date);
    const second = sortDate(right.date);

    if (category === "Speaking") {
      const leftUpcoming = first >= today;
      const rightUpcoming = second >= today;
      if (leftUpcoming !== rightUpcoming) return leftUpcoming ? -1 : 1;
      if (leftUpcoming) return first - second;
    }

    return second - first;
  });
}

function searchText(record: PortfolioRecord) {
  return [
    record.title,
    record.context,
    record.description,
    record.date,
    record.location,
    record.status,
    record.id === "ursuline" ? BRETT_COURSE_LIST : "",
    ...record.links.map((link) => link.label),
  ].filter(Boolean).join(" ");
}

function recordDescription(record: PortfolioRecord) {
  const normalize = (text: string) => text.replace(/[.?!]+$/, "").trim().toLowerCase();
  const description = normalize(record.description);
  if (description === normalize(record.title) || description === normalize(record.context)) return "";
  return record.description;
}

export default function Archive({
  Media,
  Links,
  RecordImages,
}: {
  Media: ComponentType<{ id: string; slot: string; sizes?: string }>;
  Links: RecordLinksComponent;
  RecordImages: RecordComponent;
}) {
  const now = new Date();
  const today = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
  const groups = categories.map((category) => ({
    category,
    id: categoryId(category),
    label: categoryLabel(category),
    items: orderedRecords(category, today),
  }));

  return (
    <section id="archive" className="archive chapter portfolio-archive" aria-labelledby="archive-title">
      <div className="inner">
        <header className="chapter-head archive-heading">
          <p className="eyeline">Complete professional record</p>
          <h2 id="archive-title" tabIndex={-1}>
            The archive
          </h2>
          <p className="archive-intro">
            Explore roles, speaking engagements, research, honors, press,
            independent websites, degrees, grants, and professional learning.
          </p>
        </header>
        <div className="archive-layout">
          <nav className="archive-index" aria-label="Archive categories">
            <a href="#archive" data-filter="All" aria-current="true">
              <PortfolioIcon name="archive" size={18} />
              <span>All</span>
              <span className="archive-index-count" aria-hidden="true">
                {records.length}
              </span>
            </a>
            {groups.map(({ category, id, label, items }) => (
              <a href={"#" + id} data-filter={category} key={category}>
                <PortfolioIcon name={archiveIcons[category]} size={18} />
                <span>{label}</span>
                <span className="archive-index-count" aria-hidden="true">
                  {items.length}
                </span>
              </a>
            ))}
          </nav>
          <div className="archive-list">
            <div className="archive-tools">
              <label htmlFor="bh-search">Search the archive</label>
              <div className="archive-input-row">
                <div className="archive-input">
                  <PortfolioIcon name="search" size={18} />
                  <input
                    type="search"
                    id="bh-search"
                    placeholder="Search by topic, organization, or year"
                    data-search=""
                  />
                </div>
                <button type="button" data-reset="" hidden>
                  <PortfolioIcon name="rotate-ccw" size={16} />
                  Clear filters
                </button>
              </div>
              <p className="archive-count" data-count="" role="status">
                {records.length} records
              </p>
            </div>
            <p className="archive-empty" data-empty="" hidden>
              No matching records. Try a different term or clear your filters.
            </p>
            {groups.map(({ category, id, label, items }) => (
              <details key={category} data-group="" className="archive-group" id={id}>
                <summary>
                  <h3>
                    <span>{label}</span>
                    <span className="total" data-total="">{items.length}</span>
                    <PortfolioIcon name="chevron-down" size={18} className="archive-disclosure-icon" />
                  </h3>
                </summary>
                <ul className="records" role="list">
                  {items.map((record) => {
                    const hasImage = Boolean(mediaById[record.media]);
                    const emphasis = featuredRecords.has(record.id)
                      ? "featured"
                      : category === "Learning & service" ? "historical" : "standard";
                    const description = recordDescription(record);
                    const context = [record.context, record.location]
                      .filter((value) => value && !genericContexts.has(value))
                      .join(" · ");
                    const id = "record-" + record.id;

                    return (
                      <li
                        className="archive-record"
                        data-emphasis={emphasis}
                        data-category={category}
                        data-index-row=""
                        data-search-text={searchText(record)}
                        id={id}
                        key={record.id}
                        data-asset-slot={record.assetSlot}
                      >
                        {hasImage || emphasis !== "historical" ? (
                          <div className="archive-thumbnail">
                            {hasImage ? (
                              <Media
                                id={record.media}
                                slot={record.assetSlot}
                                sizes={emphasis === "featured" ? "(max-width: 760px) 64px, 110px" : "72px"}
                              />
                            ) : (
                              <PortfolioIcon name={recordIcons[record.id] ?? archiveIcons[category]} size={21} />
                            )}
                          </div>
                        ) : null}
                        <div className="archive-record-content">
                          <div className="archive-record-heading">
                            <h4><a href={"#" + id}>{record.title}</a></h4>
                            {record.date ? <p className="archive-date">{record.date}</p> : null}
                          </div>
                          {context ? <p className="archive-context">{context}</p> : null}
                          {record.status ? <p className="record-status">{record.status}</p> : null}
                          {description ? <p className="archive-description">{description}</p> : null}
                          <Links record={record} primary={{}} />
                          <RecordImages record={record} />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
