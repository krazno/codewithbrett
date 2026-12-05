// Geometry and license are served from public/icons.
export type PortfolioIconName =
  "archive" |
  "arrow-down" |
  "arrow-up" |
  "arrow-up-right" |
  "award" |
  "book-open" |
  "briefcase-business" |
  "calendar-days" |
  "camera" |
  "chevron-down" |
  "chevron-left" |
  "chevron-right" |
  "circuit-board" |
  "code-xml" |
  "expand" |
  "file-search" |
  "file-text" |
  "globe" |
  "graduation-cap" |
  "hand-coins" |
  "handshake" |
  "images" |
  "mail" |
  "map" |
  "map-pin" |
  "menu" |
  "mic" |
  "newspaper" |
  "presentation" |
  "quote" |
  "rotate-ccw" |
  "school" |
  "search" |
  "sprout" |
  "tv" |
  "users-round" |
  "waves" |
  "x" |
  "zoom-in" |
  "zoom-out";

export const archiveIcons = {
  "Schools": "briefcase-business",
  "Speaking": "mic",
  "Research": "file-search",
  "Honors": "award",
  "Media": "newspaper",
  "Websites": "globe",
  "Education": "graduation-cap",
  "Grants": "hand-coins",
  "Learning & service": "book-open",
} as const satisfies Record<string, PortfolioIconName>;

type PortfolioIconProps = {
  name: PortfolioIconName;
  size?: number;
  className?: string;
  spriteUrl?: string;
};

/** Pair with visible text, or supply the accessible name on the parent control. */
export function PortfolioIcon({
  name,
  size = 20,
  className,
  spriteUrl = "/icons/portfolio.svg",
}: PortfolioIconProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={["bh-icon", className].filter(Boolean).join(" ")}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <use href={`${spriteUrl}#bh-${name}`} />
    </svg>
  );
}
