import type { ReactNode } from "react";
import {
  BookOpen,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  ChartNoAxesColumnIncreasing,
  ClipboardCheck,
  CodeXml,
  Cog,
  MapPin,
  Route,
  ShipWheel,
  type LucideIcon,
} from "lucide-react";
import type { PortfolioRecord } from "../lib/brett-portfolio/catalog";
import "./experience-timeline.css";

const roleIcons: Record<string, LucideIcon> = {
  "ap-reader": ClipboardCheck,
  research: BrainCircuit,
  lab: CodeXml,
  navitas: BookOpen,
  hsrc: Route,
  fallriver: Bot,
  camp: Cog,
  rbs: ChartNoAxesColumnIncreasing,
  nuwc: ShipWheel,
  admissions: MapPin,
};

function lastYear(record: PortfolioRecord) {
  return Number(record.date.match(/\b\d{4}\b/g)?.at(-1) ?? 0);
}

export default function ExperienceTimeline({
  records,
  renderPhoto,
  renderSupportingContent,
}: {
  records: readonly PortfolioRecord[];
  renderPhoto?: (record: PortfolioRecord) => ReactNode;
  renderSupportingContent?: (record: PortfolioRecord) => ReactNode;
}) {
  const apReader = records.find((record) => record.id === "ap-reader");
  const timeline = records
    .filter((record) => record !== apReader)
    .sort((left, right) => lastYear(right) - lastYear(left));
  const renderEntry = (record: PortfolioRecord) => {
    const Icon = roleIcons[record.id] ?? BriefcaseBusiness;
    const metadata = [record.date, record.location].filter(Boolean).join(" · ");
    return (
      <li key={record.id}>
        <span className="experience-timeline-icon" aria-hidden="true">
          <Icon size={18} strokeWidth={1.65} />
        </span>
        <article className="experience-entry" data-asset-slot={record.assetSlot}>
          <header className="experience-entry-heading">
            <div>
              <h3>{record.title}</h3>
              <p className="experience-entry-role">{record.context}</p>
            </div>
            {metadata ? <p className="experience-entry-meta">{metadata}</p> : null}
          </header>
          {record.description ? (
            <p className="experience-entry-description">{record.description}</p>
          ) : null}
          {renderPhoto?.(record)}
          {renderSupportingContent?.(record)}
        </article>
      </li>
    );
  };

  return (
    <>
      {apReader ? (
        <ul className="experience-timeline experience-credential" role="list">
          {renderEntry(apReader)}
        </ul>
      ) : null}
      <details className="extras experience-disclosure">
        <summary>Earlier engineering &amp; academic roles</summary>
        <ol className="experience-timeline" role="list">
          {timeline.map(renderEntry)}
        </ol>
      </details>
    </>
  );
}
