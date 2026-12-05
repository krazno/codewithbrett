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

const careerOrder: [string, LucideIcon][] = [
  ["ap-reader", ClipboardCheck],
  ["research", BrainCircuit],
  ["lab", CodeXml],
  ["navitas", BookOpen],
  ["hsrc", Route],
  ["fallriver", Bot],
  ["camp", Cog],
  ["rbs", ChartNoAxesColumnIncreasing],
  ["nuwc", ShipWheel],
  ["admissions", MapPin],
];

const roleDetails = new Map(
  careerOrder.map(([id, Icon], position) => [id, { Icon, position }]),
);
const otherRole = { Icon: BriefcaseBusiness, position: careerOrder.length };

export default function ExperienceTimeline({
  records,
  renderPhoto,
  renderSupportingContent,
}: {
  records: readonly PortfolioRecord[];
  renderPhoto?: (record: PortfolioRecord) => ReactNode;
  renderSupportingContent?: (record: PortfolioRecord) => ReactNode;
}) {
  const timeline = records
    .map((record) => ({ record, ...(roleDetails.get(record.id) ?? otherRole) }))
    .sort((left, right) => left.position - right.position);

  return (
    <details className="extras experience-disclosure">
      <summary>More professional experience</summary>
      <ol className="experience-timeline" role="list">
        {timeline.map(({ record, Icon }) => {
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
                <p className="experience-entry-description">{record.description}</p>
                {renderPhoto?.(record)}
                {renderSupportingContent?.(record)}
              </article>
            </li>
          );
        })}
      </ol>
    </details>
  );
}
