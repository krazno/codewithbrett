import type { ReactNode } from "react";
import { inCategory, type PortfolioRecord } from "../lib/brett-portfolio/catalog";
import SpeakingCalendarVisibility from "./SpeakingCalendarVisibility";
import "./speaking-section.css";

const featuredIds = ["educon", "clic", "site-permission"];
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

  const priority = new Map(featuredIds.map((id, index) => [id, index]));
  const featured = [...upcoming]
    .sort((left, right) =>
      (priority.get(left.record.id) ?? featuredIds.length) -
      (priority.get(right.record.id) ?? featuredIds.length),
    )
    .slice(0, featuredIds.length);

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
          <h2 id="speaking-title">
            Speaking &amp; conferences<span className="period" aria-hidden="true">.</span>
          </h2>
          <a className="plain-link" href="#archive-speaking" data-category-jump="Speaking">
            Browse speaking records <i className="arrow-se" aria-hidden="true" />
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
                <header>
                  {dateTime ? (
                    <time dateTime={dateTime}>{record.date}</time>
                  ) : (
                    <p>{record.date}</p>
                  )}
                  <p>{record.context}</p>
                </header>
                <h3>{record.title}</h3>
                {record.description ? <p>{record.description}</p> : null}
                {record.location ? <p className="speaking-location">{record.location}</p> : null}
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
            <h3 id="speaking-calendar-title">Upcoming calendar</h3>
            {[...calendar].map(([monthId, events]) => (
              <section className="speaking-month" key={monthId} aria-labelledby={monthId}>
                <h4 id={monthId}>{events[0].monthLabel}</h4>
                <ol role="list">
                  {events.map(({ record, dateTime, end }) => (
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
                        <p>{record.context}</p>
                        {record.location ? <p className="speaking-location">{record.location}</p> : null}
                        {record.description ? <p>{record.description}</p> : null}
                      </div>
                      {renderLinks(record)}
                    </li>
                  ))}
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
