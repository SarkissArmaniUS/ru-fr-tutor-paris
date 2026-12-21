import type { MetadataRoute } from "next";
import { defaultLocale, locales, localePath } from "@/i18n/config";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", changeFrequency: "monthly" as const, priority: 1 },
    { path: "/parcours", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/professeur", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/mentions-legales", changeFrequency: "yearly" as const, priority: 0.3 },
  ];

  return pages.flatMap(({ path, changeFrequency, priority }) => {
    const languages: Record<string, string> = {};
    for (const code of locales) {
      languages[code] = `${site.url}${localePath(code, path)}`;
    }
    languages["x-default"] = `${site.url}${localePath(defaultLocale, path)}`;

    return locales.map((code) => ({
      url: `${site.url}${localePath(code, path)}`,
      lastModified: new Date(),
      changeFrequency,
      priority,
      alternates: { languages },
    }));
  });
}
