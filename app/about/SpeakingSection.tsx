import type { ReactNode } from "react";
import { inCategory, type PortfolioRecord } from "../lib/brett-portfolio/catalog";
import SpeakingCalendarVisibility from "./SpeakingCalendarVisibility";
import "./speaking-section.css";

const featuredOrder = ["educon", "clic", "site-transfer"];
const featurePriority = new Map<string, number>(
  featuredOrder.map((id, index) => [id, index]),
);
const featuredCalendarCredits: Readonly<Partial<Record<string, string>>> = {
  educon: "With Peter Valastro",
};
const months = new Map(
  [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ].map((month, index) => [month, index]),
);

function eventSchedule(record: PortfolioRecord) {
  const match = /^([A-Za-z]+)(?: (\d{1,2})(?:[–-](\d{1,2}))?,)? (\d{4})\b/.exec(
    record.date,
  );
  if (!match) return null;

  const [, month, firstDay, lastDay, year] = match;
  const monthIndex = months.get(month);
  if (monthIndex === undefined) return null;

  const calendarYear = Number(year);
  const endDay = Number(lastDay || firstDay) ||
    new Date(Date.UTC(calendarYear, monthIndex + 1, 0)).getUTCDate();
  const start = Date.UTC(calendarYear, monthIndex, Number(firstDay) || 1);
  return {
    record,
    start,
    end: Date.UTC(calendarYear, monthIndex, endDay),
    year: calendarYear,
    monthLabel: `${month} ${year}`,
    monthId: `speaking-${year}-${month.toLowerCase()}`,
    dateTime: firstDay && !lastDay ? new Date(start).toISOString().slice(0, 10) : undefined,
  };
}

type ScheduledEvent = NonNullable<ReturnType<typeof eventSchedule>>;

export default function SpeakingSection({
  renderLinks,
}: {
  renderLinks: (record: PortfolioRecord) => ReactNode;
}) {
  const now = new Date();
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const upcoming = inCategory("Speaking")
    .filter(({ status }) => !/withdrawn|cancell?ed/i.test(status))
    .map(eventSchedule)
    .filter((event): event is ScheduledEvent => event !== null && event.end >= today)
    .sort((left, right) => left.start - right.start);

  const featured = upcoming
    .filter(({ record }) => !record.status.startsWith("Invited"))
    .sort((left, right) =>
      (featurePriority.get(left.record.id) ?? featuredOrder.length) -
      (featurePriority.get(right.record.id) ?? featuredOrder.length),
    )
    .slice(0, featuredOrder.length);
  const featuredIds = new Set(featured.map(({ record }) => record.id));
  const upcomingYears = [...new Set(upcoming.map(({ year }) => year))];
  const calendarTitle = upcomingYears.length === 1
    ? `${upcomingYears[0]} speaking calendar`
    : "Upcoming speaking calendar";

  const calendar = new Map<string, ScheduledEvent[]>();
  for (const event of upcoming) {
    const month = calendar.get(event.monthId);
    if (month) month.push(event);
    else calendar.set(event.monthId, [event]);
  }

  return (
    <section
      className="talks chapter speaking-section"
      id="conferences"
      aria-labelledby="speaking-title"
    >
      <div className="inner">
        <header className="chapter-head">
          <div>
            <p className="eyeline">Selected engagements</p>
            <h2 id="speaking-title">
              Speaking &amp; conferences<span className="chapter-period" aria-hidden="true" />
            </h2>
            <p className="speaking-intro">
              I design and lead sessions that make AI, programming, robotics,
              and mathematical thinking practical for educators.
            </p>
          </div>
          <a className="plain-link" href="#archive-speaking" data-category-jump="Speaking">
            Explore all speaking engagements <i className="arrow-se" aria-hidden="true" />
          </a>
        </header>
        {featured.length ? (
          <div className="speaking-features" data-speaking-feature-count={featured.length}>
            {featured.map(({ record, dateTime }) => (
              <article
                className="speaking-feature"
                key={record.id}
                data-asset-slot={record.assetSlot}
              >
                <p className="speaking-feature-organization">{record.context}</p>
                <h3>{record.title}</h3>
                {record.description ? (
                  <p className="speaking-feature-summary">{record.description}</p>
                ) : null}
                <div className="speaking-feature-schedule">
                  <p className="speaking-feature-date">
                    {dateTime ? <time dateTime={dateTime}>{record.date}</time> : record.date}
                  </p>
                  {record.location ? <p className="speaking-location">{record.location}</p> : null}
                </div>
                {renderLinks(record)}
              </article>
            ))}
          </div>
        ) : null}
        {upcoming.length ? (
          <section
            className="speaking-calendar"
            id="speaking-calendar"
            aria-labelledby="speaking-calendar-title"
          >
            <h3 id="speaking-calendar-title">{calendarTitle}</h3>
            {[...calendar].map(([monthId, events]) => (
              <section className="speaking-month" key={monthId} aria-labelledby={monthId}>
                <h4 id={monthId}>{events[0].monthLabel}</h4>
                <ol role="list">
                  {events.map(({ record, dateTime, end }) => {
                    const isFeatured = featuredIds.has(record.id);
                    const summary = isFeatured
                      ? featuredCalendarCredits[record.id]
                      : record.description;
                    return (
                      <li
                        className="speaking-calendar-entry"
                        key={record.id}
                        data-speaking-through={end}
                      >
                        <div className="speaking-calendar-date">
                          {dateTime ? (
                            <time dateTime={dateTime}>{record.date}</time>
                          ) : record.date}
                        </div>
                        <div className="speaking-calendar-session">
                          <h5>{record.title}</h5>
                          <p className="speaking-calendar-organization">{record.context}</p>
                          {record.location ? <p className="speaking-location">{record.location}</p> : null}
                          {record.status ? <p className="speaking-calendar-status">{record.status}</p> : null}
                          {summary ? (
                            <p className={isFeatured ? "speaking-calendar-credit" : undefined}>
                              {summary}
                            </p>
                          ) : null}
                        </div>
                        {renderLinks(record)}
                      </li>
                    );
                  })}
                </ol>
              </section>
            ))}
            <SpeakingCalendarVisibility />
          </section>
        ) : null}
      </div>
    </section>
  );
}
