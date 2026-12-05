"use client";
import { useEffect } from "react";
import { enhancePortfolio } from "./interactions";
export default function Enhancements() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".bhv2");
    if (root) return enhancePortfolio(root);
  }, []);
  return null;
}
