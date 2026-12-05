import { GA_MEASUREMENT_ID, SITE_URL } from "../lib/site";

const sections = [
  [".topbar, .skip", "navigation"],
  [".cover", "hero"],
  ["#education-foundation", "education"],
  ["#experience", "experience"],
  ["#conferences", "speaking"],
  ["#recognition", "research"],
  ["#honors", "honors"],
  ["#guides", "guides"],
  ["#media", "press"],
  ["#archive", "archive"],
  ["#contact", "contact"],
  [".footer", "footer"],
] as const;

const navigationTargets = new Map([
  ["#top", "back-to-top"],
  ["#main-content", "skip-to-content"],
  ["#experience", "experience"],
  ["#conferences", "speaking"],
  ["#recognition", "research"],
  ["#archive", "archive"],
  ["#contact", "contact"],
  ["#record-business", "record-business"],
]);

const archiveCategories = new Map([
  ["#archive", "all"],
  ["#archive-schools", "schools"],
  ["#archive-speaking", "speaking"],
  ["#archive-research", "research"],
  ["#archive-honors", "honors"],
  ["#archive-media", "media"],
  ["#archive-websites", "websites"],
  ["#archive-education", "education"],
  ["#archive-grants", "grants"],
  ["#archive-learning-service", "learning-service"],
]);

const disclosureControls = [
  [".secondary-sources, .credential-sources", "sources"],
  [".experience-disclosure", "engineering-roles"],
  [".mobile-menu", "mobile-menu"],
] as const;

const targetSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

type PortfolioEvent = {
  portfolio_target: string;
  portfolio_section: typeof sections[number][1];
  send_to: string;
  page_location: string;
  page_referrer: string;
};

function disclosureTarget(summary: Element, declared: string | null) {
  const details = summary.parentElement;
  if (!(details instanceof HTMLDetailsElement)) return;

  let control = declared ?? details.getAttribute("data-portfolio-target") ?? undefined;
  if (!control && details.hasAttribute("data-group")) {
    const category = archiveCategories.get(`#${details.id}`);
    if (category) control = `category-${category}-details`;
  }
  control ??= disclosureControls.find(([selector]) => details.matches(selector))?.[1];
  // A native click runs before the browser changes the disclosure's state.
  if (control) return `${control}-${details.open ? "close" : "open"}`;
}

function linkTarget(link: Element, declared: string | null) {
  if (!link.hasAttribute("href")) return;
  if (declared) return declared;

  const destination = link.getAttribute("href") ?? "";
  if (link.matches("[data-filter], [data-category-jump]")) {
    const category = archiveCategories.get(destination);
    if (category) return `category-${category}`;
  }

  if (link.closest(".contact-actions")) {
    if (link.matches('[href^="mailto:"]')) return "email-speaking";
    if (link.matches(".plain-link")) return "linkedin";
  }

  const archiveRecord = link.closest("[data-index-row]");
  if (archiveRecord && destination === `#${archiveRecord.id}`) {
    return archiveRecord.id;
  }

  const navigation = navigationTargets.get(destination);
  if (navigation) return navigation;
  if (
    link.closest(".source-links") ||
    link.matches(".credential-reference, .press-feature .plain-link, .foundation-campus a")
  ) {
    return "source-link";
  }
}

export function setupPortfolioAnalytics(root: HTMLElement) {
  if (window.location.origin !== SITE_URL) return () => {};

  const listener = new AbortController();
  const options = { capture: true, passive: true, signal: listener.signal };
  const analyticsWindow = window as Window & {
    gtag?: (command: "event", name: "portfolio_click", parameters: PortfolioEvent) => void;
  };

  function trackClick(event: MouseEvent) {
    if (!event.isTrusted || event.button !== (event.type === "auxclick" ? 1 : 0)) return;

    const control = event.target instanceof Element
      ? event.target.closest("a, button, summary")
      : null;
    if (!control || !root.contains(control) || (event.type === "auxclick" && control.tagName !== "A")) return;

    const section = sections.find(([selector]) => control.closest(selector))?.[1];
    if (!section || typeof analyticsWindow.gtag !== "function") return;

    const declared = control.getAttribute("data-portfolio-target");
    let target: string | undefined;
    if (control.tagName === "A") target = linkTarget(control, declared);
    else if (control.tagName === "SUMMARY") target = disclosureTarget(control, declared);
    else if (control.matches("[data-reset]")) target = "clear-filters";
    if (!target || target.length > 100 || !targetSlug.test(target)) return;

    analyticsWindow.gtag("event", "portfolio_click", {
      portfolio_target: target,
      portfolio_section: section,
      send_to: GA_MEASUREMENT_ID,
      // Archive queries can contain free text. Keep the event's page context clean.
      page_location: `${SITE_URL}/about/`,
      page_referrer: "",
    });
  }

  root.addEventListener("click", trackClick, options);
  root.addEventListener("auxclick", trackClick, options);
  return () => listener.abort();
}
