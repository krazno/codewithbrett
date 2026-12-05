/** Enhances the server-rendered archive. Every external source remains a normal link. */
export function enhancePortfolio(root: HTMLElement) {
  if (root.dataset.enhanced === "true") return;
  root.dataset.enhanced = "true";
  const abort = new AbortController(),
    signal = abort.signal;
  const observers: IntersectionObserver[] = [];
  const options = { signal };
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s);
  const all = <T extends HTMLElement>(s: string) =>
    Array.from(root.querySelectorAll<T>(s));
  const input = $<HTMLInputElement>("[data-search]");
  const archive = $<HTMLElement>("#archive");
  const rows = all<HTMLElement>("[data-index-row]");
  const groups = all<HTMLDetailsElement>("[data-group]");
  const count = $<HTMLElement>("[data-count]");
  const chips = all<HTMLButtonElement>("[data-filter]");
  const reset = $<HTMLButtonElement>("[data-reset]");
  let filter = "All";
  function normalize(s: string) {
    return s
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();
  }
  function applyFilters(sync: boolean) {
    if (!input) return;
    const term = input.value.trim(),
      words = normalize(term).split(/\s+/).filter(Boolean);
    let found = 0;
    rows.forEach((row) => {
      const include =
        (filter === "All" || row.dataset.category === filter) &&
        words.every((word) =>
          normalize(row.dataset.searchText ?? row.textContent ?? "").includes(
            word,
          ),
        );
      row.hidden = !include;
      if (include) found++;
    });
    groups.forEach((group) => {
      group.hidden = !group.querySelector("[data-index-row]:not([hidden])");
      if (filter !== "All" || term) group.open = !group.hidden;
      else group.open = group.dataset.defaultOpen === "true";
    });
    chips.forEach((chip) =>
      chip.setAttribute("aria-pressed", String(chip.dataset.filter === filter)),
    );
    if (count)
      count.textContent = found + (found === 1 ? " record" : " records");
    const empty = $<HTMLElement>("[data-empty]");
    if (empty) empty.hidden = found > 0;
    if (reset) reset.hidden = !term && filter === "All";
    if (sync && location.protocol !== "file:") {
      const url = new URL(location.href);
      if (term) url.searchParams.set("q", term);
      else url.searchParams.delete("q");
      if (filter === "All") url.searchParams.delete("kind");
      else url.searchParams.set("kind", filter);
      if (term || filter !== "All") url.hash = "archive";
      history.replaceState(history.state, "", url);
    }
  }
  function readFilters() {
    if (!input) return;
    const params = new URL(location.href).searchParams;
    input.value = params.get("q") ?? "";
    filter = chips.some((c) => c.dataset.filter === params.get("kind"))
      ? params.get("kind")!
      : "All";
    applyFilters(false);
  }
  if (input && archive) {
    rows.forEach((row) => (row.dataset.searchText = row.textContent ?? ""));
    input.addEventListener("input", () => applyFilters(true), options);
    chips.forEach((chip) =>
      chip.addEventListener(
        "click",
        () => {
          filter = chip.dataset.filter || "All";
          applyFilters(true);
        },
        options,
      ),
    );
    reset?.addEventListener(
      "click",
      () => {
        input.value = "";
        filter = "All";
        applyFilters(true);
        input.focus();
      },
      options,
    );
    function revealFragment() {
      if (
        !location.hash.startsWith("#record-") &&
        !location.hash.startsWith("#archive-")
      )
        return;
      const target = document.getElementById(location.hash.slice(1));
      if (!target || !root.contains(target)) return;
      const parent = target.closest<HTMLDetailsElement>("details[data-group]");
      if (!parent) return;
      if (target.hidden || parent.hidden) {
        input!.value = "";
        filter = "All";
        applyFilters(false);
      }
      parent.open = true;
      requestAnimationFrame(() =>
        target.scrollIntoView({ block: "start", behavior: "instant" }),
      );
    }
    const restore = () => {
      readFilters();
      revealFragment();
    };
    restore();
    window.addEventListener("hashchange", revealFragment, options);
    window.addEventListener("popstate", restore, options);
  }
  all<HTMLAnchorElement>("[data-category-jump]").forEach((link) =>
    link.addEventListener(
      "click",
      (event) => {
        if (!input) return;
        event.preventDefault();
        input.value = "";
        filter = link.dataset.categoryJump || "All";
        applyFilters(true);
        const group = groups.find((g) => !g.hidden);
        const heading = group?.querySelector("summary");
        heading?.focus();
        heading?.scrollIntoView({ block: "start", behavior: "instant" });
      },
      options,
    ),
  );
  const menu = $<HTMLDetailsElement>(".mobile-menu");
  menu?.querySelectorAll("a").forEach((link) =>
    link.addEventListener(
      "click",
      () => {
        menu.open = false;
      },
      options,
    ),
  );
  root.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape" && menu?.open) {
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }
    },
    options,
  );
  const dialog = $<HTMLDialogElement>("dialog[data-viewer]");
  let opener: HTMLElement | null = null;
  const triggers = all<HTMLAnchorElement>("[data-open-media]");
  const images = Array.from(
    new Map(triggers.map((trigger) => [trigger.href, trigger])).values(),
  );
  const previousImage = dialog?.querySelector<HTMLButtonElement>("[data-back]");
  const nextImage = dialog?.querySelector<HTMLButtonElement>("[data-forward]");
  let selected = -1;
  const dialogImage = dialog?.querySelector<HTMLImageElement>(
    "[data-viewer-image]",
  );
  const dialogCaption = dialog?.querySelector<HTMLElement>(
    "[data-viewer-caption]",
  );
  const dialogCredit = dialog?.querySelector<HTMLElement>(
    "[data-viewer-credit]",
  );
  const dialogSrc = dialog?.querySelector<HTMLAnchorElement>(
    "[data-viewer-source]",
  );
  const setImage = (trigger: HTMLAnchorElement) => {
    const image = trigger.querySelector("img");
    if (!image || !dialogImage || !dialogCaption || !dialogCredit || !dialogSrc)
      return;
    selected = images.findIndex((item) => item.href === trigger.href);
    previousImage?.setAttribute("aria-disabled", String(selected <= 0));
    nextImage?.setAttribute(
      "aria-disabled",
      String(selected >= images.length - 1),
    );
    dialogImage.src = trigger.href;
    dialogImage.alt = image.alt;
    dialogCaption.textContent = trigger.dataset.caption || image.alt;
    dialogCredit.textContent = trigger.dataset.credit || "";
    if (trigger.dataset.source) {
      dialogSrc.href = trigger.dataset.source;
      dialogSrc.hidden = false;
    } else {
      dialogSrc.removeAttribute("href");
      dialogSrc.hidden = true;
    }
    dialog?.classList.remove("magnified");
    const zoom = dialog?.querySelector("button[data-magnify]");
    zoom?.setAttribute("aria-pressed", "false");
  };
  if (dialog && typeof dialog.showModal === "function") {
    triggers.forEach((trigger) =>
      trigger.addEventListener(
        "click",
        (event) => {
          if (
            event instanceof MouseEvent &&
            (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
          )
            return;
          event.preventDefault();
          opener = trigger;
          setImage(trigger);
          dialog.showModal();
          root.classList.add("viewer-open");
        },
        options,
      ),
    );
    dialog
      .querySelector("[data-close]")
      ?.addEventListener("click", () => dialog.close(), options);
    dialog.addEventListener(
      "close",
      () => {
        root.classList.remove("viewer-open");
        opener?.focus({ preventScroll: true });
      },
      options,
    );
    dialog.addEventListener(
      "click",
      (event) => {
        if (event.target === dialog) dialog.close();
      },
      options,
    );
    const stepImage = (delta: number) => {
      const target = images[selected + delta];
      if (target) setImage(target);
    };
    previousImage?.addEventListener("click", () => stepImage(-1), options);
    nextImage?.addEventListener("click", () => stepImage(1), options);
    dialog.addEventListener(
      "keydown",
      (event) => {
        if (dialog.classList.contains("magnified")) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          stepImage(event.key === "ArrowLeft" ? -1 : 1);
        }
      },
      options,
    );
    const zoom = dialog.querySelector<HTMLButtonElement>("[data-magnify]");
    zoom?.addEventListener(
      "click",
      () => {
        dialog.classList.toggle("magnified");
        zoom.setAttribute(
          "aria-pressed",
          String(dialog.classList.contains("magnified")),
        );
      },
      options,
    );
  }
  const steps = all<HTMLElement>("[data-step]");
  const scenes = all<HTMLElement>("[data-scene]");
  if ("IntersectionObserver" in window && steps.length) {
    const visibleSteps = new Set<Element>();
    const stepsFromBottom = [...steps].reverse();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) visibleSteps.add(target);
          else visibleSteps.delete(target);
        }
        const current = stepsFromBottom.find((step) => visibleSteps.has(step));
        if (!current) return;
        scenes.forEach(
          (scene) =>
            (scene.dataset.active = String(
              scene.dataset.scene === current.dataset.step,
            )),
        );
      },
      { rootMargin: "-15% 0px -48% 0px", threshold: 0 },
    );
    steps.forEach((step) => observer.observe(step));
    observers.push(observer);
  }
  return () => {
    abort.abort();
    observers.forEach((observer) => observer.disconnect());
    if (dialog?.open) dialog.close();
    delete root.dataset.enhanced;
  };
}
