/** Canonical site constants for metadata, robots, and JSON-LD. */
export const SITE_URL = "https://www.codewithbrett.com";
export const SITE_NAME = "Code with Brett";
export const SITE_BRAND_ICON = "/icon.png";
export const URSULINE_HOME = "/ursuline/";
export const BRETT_MEETING_URL = "https://calendar.app.google/Y59k115ZMYyLjcUG6";
export const GA_MEASUREMENT_ID = "G-YWTLFCFMLB";
export const BRETT_FULL_NAME = "Brett Michael Hannan";
export const BRETT_PROFILE_UPDATED = "2026-12-09";
export const BRETT_TEACHING_ROLE = "Teacher of AP Computer Science and Advanced Calculus Honors";
export const BRETT_COURSE_NAMES = {
  "ap-csp-b": "AP Computer Science Principles",
  "ap-csa-h": "AP Computer Science A",
  "calculus-h-d": "Advanced Calculus Honors",
} as const;
export const BRETT_COURSE_LIST = new Intl.ListFormat("en-US").format(
  Object.values(BRETT_COURSE_NAMES),
);
export const SITE_DESCRIPTION = "Explore Brett Hannan’s portfolio in software engineering, education, and school leadership, or schedule a meeting through Google Calendar.";

export const DEFAULT_OG_IMAGE = {
  url: "/media/brett-portfolio/social-card-atlantic.jpg",
  width: 1200,
  height: 630,
  alt: "Code with Brett, with the orange B on navy and a portrait of Brett Hannan",
} as const;

export const BRETT_PORTRAIT = {
  url: "/media/branded/brett-hannan-headshot.png",
  width: 499,
  height: 499,
  alt: "Brett Hannan in a white collared shirt",
} as const;
