import type { ReactNode } from "react";
import {
  mediaById,
  type PortfolioMedia,
  type PortfolioRecord,
} from "../lib/brett-portfolio/catalog";
import contactPhotos from "./contact-photos.json";
import "./feature-photos.css";

type FeaturePhoto = Pick<PortfolioMedia, "file" | "width" | "height" | "renditions"> & {
  position?: string;
};

function contactPhoto(name: string, position?: string) {
  const photo = contactPhotos.find((entry) => entry.file.endsWith(`/${name}.webp`));
  return photo ? { ...photo, position: position ?? photo.position } : undefined;
}

const featurePhotos: Readonly<Record<string, FeaturePhoto | undefined>> = {
  clic: contactPhoto("laptop-workshop"),
  educon: contactPhoto("binary-numbers-at-centner"),
  "site-transfer": contactPhoto("robotics-lab"),
  interview: contactPhoto("greene-classroom-tablet", "55% 14%"),
  business: contactPhoto("greene-robotics-huddle"),
  "laser-slides": mediaById["slot-10"],
};

export default function FeatureCard({
  record,
  children,
}: {
  record: PortfolioRecord;
  children: ReactNode;
}) {
  const photo = featurePhotos[record.id];
  return (
    <article className="feature-card" data-asset-slot={record.assetSlot}>
      {photo ? (
        <div className="feature-card-photo" aria-hidden="true">
          <img
            src={photo.file}
            srcSet={photo.renditions
              ?.map(({ file, width }) => `${file} ${width}w`)
              .join(", ")}
            sizes="(max-width: 760px) calc(100vw - 38px), 31vw"
            width={photo.width}
            height={photo.height}
            alt=""
            loading="lazy"
            decoding="async"
            style={{ objectPosition: photo.position }}
          />
        </div>
      ) : null}
      <div className="feature-card-copy">{children}</div>
    </article>
  );
}
