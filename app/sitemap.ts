import type { MetadataRoute } from "next";
import { SITE_ORIGIN, SUPPORTED_LANGS, localizePath } from "../lib/i18n/config";
import { PAGE_PATHS, type PageKey } from "../lib/i18n/seo";

const PRIORITY_MAP: Record<PageKey, number> = {
  home: 1.0,
  products: 0.9,
  technology: 0.9,
  about: 0.8,
  distributors: 0.8,
  contact: 0.8,
  privacy: 0.3,
  terms: 0.3,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  (Object.keys(PAGE_PATHS) as PageKey[]).forEach((pageKey) => {
    const basePath = PAGE_PATHS[pageKey];
    const languages: Record<string, string> = {};
    for (const code of SUPPORTED_LANGS) {
      languages[code] = `${SITE_ORIGIN}${localizePath(basePath, code)}`;
    }
    languages["x-default"] = `${SITE_ORIGIN}${basePath}`;

    for (const code of SUPPORTED_LANGS) {
      entries.push({
        url: `${SITE_ORIGIN}${localizePath(basePath, code)}`,
        lastModified: now,
        changeFrequency: pageKey === "privacy" || pageKey === "terms" ? "yearly" : "weekly",
        priority: code === "en" ? PRIORITY_MAP[pageKey] : Number((PRIORITY_MAP[pageKey] * 0.9).toFixed(2)),
        alternates: {
          languages,
        },
      });
    }
  });

  return entries;
}
