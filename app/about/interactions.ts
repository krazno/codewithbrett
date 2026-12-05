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
  const archive = $<HTMLElement>("#archive");
  const input = archive?.querySelector<HTMLInputElement>("[data-search]");
  const rows = Array.from(archive?.querySelectorAll<HTMLElement>("[data-index-row]") ?? []);
  const groups = Array.from(archive?.querySelectorAll<HTMLDetailsElement>("[data-group]") ?? []);
  const categoryLinks = Array.from(archive?.querySelectorAll<HTMLAnchorElement>("[data-filter]") ?? []);
  const reset = archive?.querySelector<HTMLButtonElement>("[data-reset]");
  const count = archive?.querySelector<HTMLElement>("[data-count]");
  const empty = archive?.querySelector<HTMLElement>("[data-empty]");
  let filter = "All";

  const normalizeSearch = (text: string) =>
    text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const archiveSearch = rows.map((row) => ({
    row,
    text: normalizeSearch(row.dataset.searchText ?? row.textContent ?? ""),
  }));

  function applyFilters() {
    if (!input) return;

    const words = normalizeSearch(input.value.trim()).split(/\s+/).filter(Boolean);
    let found = 0;
    for (const { row, text } of archiveSearch) {
      const match =
        (filter === "All" || row.dataset.category === filter) &&
        words.every((word) => text.includes(word));
      row.hidden = !match;
      if (match) found++;
    }

    const filtering = filter !== "All" || words.length > 0;
    for (const group of groups) {
      const matches = group.querySelectorAll("[data-index-row]:not([hidden])").length;
      group.hidden = matches === 0;
      group.open = filtering ? matches > 0 : group.dataset.defaultOpen === "true";
      const total = group.querySelector("[data-total]");
      if (total) total.textContent = String(matches);
    }

    for (const link of categoryLinks) {
      if (link.dataset.filter === filter) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }

    if (count) count.textContent = found + (found === 1 ? " record" : " records");
    if (empty) empty.hidden = found > 0;
    if (reset) reset.hidden = !filtering;
  }

  function writeFilters(fragment: string, push = false) {
    if (!input || location.protocol === "file:") return;

    const url = new URL(location.href);
    const query = input.value.trim();
    if (query) url.searchParams.set("q", query);
    else url.searchParams.delete("q");
    if (filter !== "All") url.searchParams.set("kind", filter);
    else url.searchParams.delete("kind");
    url.hash = fragment;

    if (url.href !== location.href) {
      if (push) history.pushState(history.state, "", url);
      else history.replaceState(history.state, "", url);
    }
  }

  function revealFragment() {
    if (!input || !/^#(?:record-|archive-)/.test(location.hash)) return;

    const target = document.getElementById(location.hash.slice(1));
    const group = target?.closest<HTMLDetailsElement>("details[data-group]");
    if (!target || !group || !archive?.contains(target)) return;

    if (target.hidden || group.hidden) {
      input.value = "";
      filter = "All";
      applyFilters();
      writeFilters(location.hash);
    }

    group.open = true;
    requestAnimationFrame(() =>
      target.scrollIntoView({ block: "start", behavior: "instant" }),
    );
  }

  function readFilters() {
    if (!input) return;

    const params = new URL(location.href).searchParams;
    const kind = params.get("kind");
    input.value = params.get("q") ?? "";
    filter = kind && categoryLinks.some((link) => link.dataset.filter === kind) ? kind : "All";
    applyFilters();
    revealFragment();
  }

  function activeGroup() {
    const fragment = categoryLinks.find((link) => link.dataset.filter === filter)?.hash;
    return groups.find((group) => "#" + group.id === fragment && !group.hidden);
  }

  if (input && archive) {
    input.addEventListener(
      "input",
      () => {
        applyFilters();
        const group = activeGroup();
        writeFilters(group ? "#" + group.id : "#archive");
      },
      options,
    );

    reset?.addEventListener(
      "click",
      () => {
        input.value = "";
        filter = "All";
        applyFilters();
        writeFilters("#archive");
        input.focus();
      },
      options,
    );

    for (const link of [...categoryLinks, ...all<HTMLAnchorElement>("[data-category-jump]")]) {
      link.addEventListener(
        "click",
        (event) => {
          if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault();

          if (link.dataset.categoryJump) input.value = "";
          filter = link.dataset.filter ?? link.dataset.categoryJump ?? "All";
          applyFilters();
          const group = activeGroup();
          writeFilters(group ? "#" + group.id : "#archive", true);

          const heading = group?.querySelector("summary") ?? (filter === "All" ? $("#archive-title") : input);
          heading?.focus({ preventScroll: true });
          (group ?? archive).scrollIntoView({ block: "start", behavior: "instant" });
        },
        options,
      );
    }

    readFilters();
    window.addEventListener("hashchange", revealFragment, options);
    window.addEventListener("popstate", readFilters, options);
  }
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

  const cover = $<HTMLElement>(".cover");
  const portrait = $<HTMLElement>(".portrait-art");
  const roles = $<HTMLElement>(".cover .roles");
  const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  let portraitFrame = 0;
  if (cover && portrait && roles) {
    const updatePortrait = () => {
      portraitFrame = 0;
      if (!motion.matches) return;

      const mobile = window.innerWidth <= 680;
      const range = Math.max(
        1,
        Math.min(mobile ? 160 : 300, cover.clientHeight * 0.62),
      );
      const progress = Math.max(0, Math.min(window.scrollY / range, 1));
      const lowerEdge = (mobile ? roles : cover).getBoundingClientRect();
      const boundary = mobile ? lowerEdge.top : lowerEdge.bottom;
      const clearance = Math.max(
        0,
        boundary - portrait.getBoundingClientRect().bottom - 4,
      );
      const travel = Math.min(mobile ? 17 : 78, clearance);
      portrait.style.setProperty("--portrait-progress", String(progress));
      portrait.style.setProperty("--portrait-drop", `${progress * travel}px`);
    };

    function queuePortrait() {
      if (motion.matches && !portraitFrame) {
        portraitFrame = requestAnimationFrame(updatePortrait);
      }
    }

    window.addEventListener("scroll", queuePortrait, {
      ...options,
      passive: true,
    });
    window.addEventListener("resize", queuePortrait, options);
    motion.addEventListener("change", queuePortrait, options);
    queuePortrait();
  }

  if (motion.matches && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          target.classList.add("scroll-entered");
          observer.unobserve(target);
        });
      },
      { rootMargin: "0px 0px 24px 0px" },
    );
    all(".chapter-head, #school-title, #contact-title").forEach((heading) =>
      observer.observe(heading),
    );
    observers.push(observer);
  }

  return () => {
    abort.abort();
    observers.forEach((observer) => observer.disconnect());
    cancelAnimationFrame(portraitFrame);
    portrait?.style.removeProperty("--portrait-progress");
    portrait?.style.removeProperty("--portrait-drop");
    if (dialog?.open) dialog.close();
    delete root.dataset.enhanced;
  };
}
