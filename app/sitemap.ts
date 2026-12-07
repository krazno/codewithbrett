import type { MetadataRoute } from "next";
import { BRETT_PROFILE_UPDATED, SITE_URL } from "./lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  return [
    {
      url: `${base}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/about/`,
      lastModified: BRETT_PROFILE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/orientation/`,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: `${base}/resources/`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/ursuline-ai/`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/tools/function-garden/`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${base}/tools/average-to-instantaneous/`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${base}/tools/average-and-instantaneous-rates/`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${base}/tools/limits-approaching/`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${base}/tools/exploring-limits/`,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${base}/tools/limit-properties/`,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${base}/tools/qod10-limits-retrieval/`,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${base}/tools/check-your-limits/`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
