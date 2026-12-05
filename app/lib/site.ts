/** Canonical site constants for metadata, robots, and JSON-LD. */
export const SITE_URL = "https://www.codewithbrett.com";
export const SITE_NAME = "Code with Brett";
export const GA_MEASUREMENT_ID = "G-YWTLFCFMLB";
export const BRETT_FULL_NAME = "Brett Michael Hannan";
export const BRETT_PROFILE_UPDATED = "2026-12-05T15:35:12Z";
export const BRETT_TEACHING_ROLE = "Teacher of AP Computer Science and Advanced Calculus Honors";
export const BRETT_COURSE_NAMES = {
  "ap-csp-b": "AP Computer Science Principles",
  "ap-csa-h": "AP Computer Science A",
  "calculus-h-d": "Advanced Calculus Honors",
} as const;
export const BRETT_COURSE_LIST = new Intl.ListFormat("en-US").format(
  Object.values(BRETT_COURSE_NAMES),
);
export const SITE_DESCRIPTION = `Brett Hannan teaches ${BRETT_COURSE_LIST} at Ursuline Academy in Dedham, Massachusetts.`;

export const DEFAULT_OG_IMAGE = {
  url: "/media/branded/brett-with-students.png",
  width: 1024,
  height: 768,
  alt: "Brett Hannan with Ursuline Academy students",
} as const;

export const BRETT_PORTRAIT = {
  url: "/media/branded/brett-hannan-headshot.png",
  width: 499,
  height: 499,
  alt: "Brett Hannan in a white collared shirt",
} as const;
