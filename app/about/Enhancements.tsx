"use client";
import { useEffect } from "react";
import { enhancePortfolio } from "./interactions";
import { setupPortfolioAnalytics } from "./portfolioAnalytics";
import { setupSchoolStory } from "./schoolStory";

export default function Enhancements() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".bhv2");
    if (!root) return;

    const stopInteractions = enhancePortfolio(root);
    const stopAnalytics = setupPortfolioAnalytics(root);
    const stopSchoolStory = setupSchoolStory(root);
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let disposed = false;
    let stopMotion: (() => void) | undefined;

    const applyMotionPreference = async () => {
      if (!preference.matches) {
        stopMotion?.();
        stopMotion = undefined;
        return;
      }

      try {
        const { setupCinematicMotion } = await import("./cinematicMotion");
        if (!disposed && preference.matches && !stopMotion) {
          stopMotion = setupCinematicMotion(root);
        }
      } catch (error) {
        console.warn("Portfolio motion could not load.", error);
      }
    };

    void applyMotionPreference();
    preference.addEventListener("change", applyMotionPreference);

    return () => {
      disposed = true;
      preference.removeEventListener("change", applyMotionPreference);
      stopMotion?.();
      stopSchoolStory();
      stopAnalytics();
      stopInteractions?.();
    };
  }, []);

  return null;
}
