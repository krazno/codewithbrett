import data from "./records.json";
import mediaData from "./media.json";

export const categories = [
  "Schools",
  "Speaking",
  "Research",
  "Honors",
  "Media",
  "Websites",
  "Education",
  "Grants",
  "Learning & service",
] as const;
export type Category = (typeof categories)[number];
export interface PortfolioLink {
  url: string;
  label: string;
}
export interface PortfolioMedia {
  id: string;
  file: string;
  alt: string;
  caption: string;
  credit: string;
  source: string;
  position: string;
  width: number;
  height: number;
  renditions?: { width: number; file: string }[];
}
export interface PortfolioRecord {
  id: string;
  category: Category;
  title: string;
  context: string;
  description: string;
  date: string;
  location: string;
  status: string;
  art: string;
  assetSlot: string;
  media: string;
  mediaSlots?: Record<string, string>;
  links: PortfolioLink[];
}
export const mediaById: Readonly<Record<string, PortfolioMedia>> =
  Object.fromEntries(mediaData.map((asset) => [asset.id, asset]));
export const records: readonly PortfolioRecord[] = data as PortfolioRecord[];
export const recordsById = new Map(
  records.map((record) => [record.id, record]),
);
export function requireRecord(id: string): PortfolioRecord {
  const record = recordsById.get(id);
  if (!record) throw Error("Missing portfolio record: " + id);
  return record;
}
export function inCategory(category: Category) {
  return records.filter((record) => record.category === category);
}
export const publicIndex = {
  version: 3,
  categories,
  records,
  assets: mediaData,
};
