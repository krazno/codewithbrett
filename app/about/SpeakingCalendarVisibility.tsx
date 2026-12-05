"use client";

import { useEffect } from "react";

const dayInMilliseconds = 24 * 60 * 60 * 1000;

export default function SpeakingCalendarVisibility() {
  useEffect(() => {
    const calendar = document.getElementById("speaking-calendar");
    if (!calendar) return;

    const groups = Array.from(
      calendar.querySelectorAll<HTMLElement>(".speaking-month"),
      (month) => ({
        month,
        entries: Array.from(month.querySelectorAll<HTMLElement>("[data-speaking-through]")),
      }),
    );
    let timer: number | undefined;

    const update = () => {
      const now = new Date();
      const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
      for (const { month, entries } of groups) {
        for (const entry of entries) {
          entry.hidden = Number(entry.dataset.speakingThrough) < today;
        }
        month.hidden = !entries.some((entry) => !entry.hidden);
      }
      calendar.hidden = groups.every(({ month }) => month.hidden);

      window.clearTimeout(timer);
      timer = window.setTimeout(update, today + dayInMilliseconds - now.getTime() + 50);
    };

    function syncVisibility() {
      if (document.visibilityState === "visible") update();
    }

    update();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  return null;
}
