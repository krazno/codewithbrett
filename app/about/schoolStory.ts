export const schoolChangeEvent = "portfolio:school-change";

export interface SchoolChange {
  step: HTMLElement;
  scene: HTMLElement;
  sceneChanged: boolean;
}

export function setupSchoolStory(root: HTMLElement): () => void {
  const story = root.querySelector<HTMLElement>("#experience");
  const stage = story?.querySelector<HTMLElement>(".story-stage");
  if (!story || !stage) return () => {};

  const scenes = [...stage.querySelectorAll<HTMLElement>("[data-scene]")];
  const originalStates = scenes.map((scene) => scene.dataset.active);
  const entries = [...story.querySelectorAll<HTMLElement>("[data-step]")].flatMap(
    (step) => {
      const scene = scenes.find(
        (item) => item.dataset.scene === step.dataset.step,
      );
      return scene ? [{ step, scene }] : [];
    },
  );
  if (!entries.length) return () => {};

  const listeners = new AbortController();
  const { signal } = listeners;
  let frame = 0;
  let crossedIndex = -1;
  let activeScene: HTMLElement | undefined;
  const measureReadingLine = () => {
    const stickyInset = Number.parseFloat(getComputedStyle(stage).top);
    // Match the pinned frame's top so a new photo doesn't lead the visible role.
    return stage.getClientRects().length && Number.isFinite(stickyInset)
      ? stickyInset
      : window.innerHeight * 0.35;
  };
  let readingLine = measureReadingLine();

  function synchronize(animate: boolean) {
    let index = entries.length - 1;
    while (
      index >= 0 && entries[index].step.getBoundingClientRect().top > readingLine
    ) {
      index--;
    }

    const entry = entries[Math.max(0, index)];
    const sceneChanged = entry.scene !== activeScene;
    if (sceneChanged) {
      for (const scene of scenes) {
        scene.dataset.active = String(scene === entry.scene);
      }
      activeScene = entry.scene;
    }

    const crossed = index !== crossedIndex;
    crossedIndex = index;
    if (animate && crossed && index >= 0) {
      root.dispatchEvent(
        new CustomEvent<SchoolChange>(schoolChangeEvent, {
          detail: { ...entry, sceneChanged },
        }),
      );
    }
  }

  const schedule = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      synchronize(true);
    });
  };

  function refresh() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    readingLine = measureReadingLine();
    synchronize(false);
  }

  synchronize(false);
  stage.dataset.schoolTracked = "true";

  window.addEventListener("scroll", schedule, { passive: true, signal });
  window.addEventListener("resize", refresh, { signal });
  window.addEventListener("pageshow", refresh, { signal });
  window.addEventListener("hashchange", refresh, { signal });

  const observer =
    typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(refresh);
  observer?.observe(story);
  entries.forEach(({ step }) => observer?.observe(step));

  return () => {
    listeners.abort();
    observer?.disconnect();
    if (frame) cancelAnimationFrame(frame);
    delete stage.dataset.schoolTracked;
    scenes.forEach((scene, index) => {
      const original = originalStates[index];
      if (original === undefined) delete scene.dataset.active;
      else scene.dataset.active = original;
    });
  };
}
