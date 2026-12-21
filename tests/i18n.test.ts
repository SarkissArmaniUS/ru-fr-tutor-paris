import { describe, expect, it } from "vitest";
import { alternatesFor } from "../src/i18n/alternates";
import { defaultLocale, isLocale, locales, negotiateLocale } from "../src/i18n/config";
import { dictionaries } from "../src/i18n";
import { fr } from "../src/i18n/dictionaries/fr";

function leafPaths(value: unknown, prefix = ""): string[] {
  if (value === null || typeof value !== "object") {
    return [prefix];
  }
  return Object.entries(value).flatMap(([key, child]) =>
    leafPaths(child, prefix ? `${prefix}.${key}` : key),
  );
}

function leafValues(value: unknown): unknown[] {
  if (value === null || typeof value !== "object") return [value];
  return Object.values(value).flatMap((child) => leafValues(child));
}

describe("dictionaries", () => {
  const reference = leafPaths(fr).sort();

  it.each(locales)("%s has exactly the same keys as fr", (locale) => {
    expect(leafPaths(dictionaries[locale]).sort()).toEqual(reference);
  });

  it.each(locales)("%s has no empty strings", (locale) => {
    const values = leafValues(dictionaries[locale]);
    for (const value of values) {
      expect(typeof value === "string" && value.trim().length > 0).toBe(true);
    }
  });

  it.each(locales)("%s keeps the same number of FAQ items as fr", (locale) => {
    expect(dictionaries[locale].faq.items).toHaveLength(fr.faq.items.length);
  });

  it.each(locales)("%s keeps the exact VAT notice from the tax code", (locale) => {
    expect(dictionaries[locale].pricing.vat).toContain("TVA non applicable, article 293 B du CGI");
  });
});

describe("locale helpers", () => {
  it("recognises supported locales only", () => {
    expect(isLocale("fr")).toBe(true);
    expect(isLocale("uk")).toBe(true);
    expect(isLocale("de")).toBe(false);
    expect(isLocale("")).toBe(false);
  });

  it("falls back to the default locale", () => {
    expect(defaultLocale).toBe("fr");
    expect(negotiateLocale(null)).toBe("fr");
    expect(negotiateLocale("de-DE,de;q=0.9")).toBe("fr");
  });

  it("picks the best supported language by q-weight", () => {
    expect(negotiateLocale("ru-RU,ru;q=0.9,en;q=0.8")).toBe("ru");
    expect(negotiateLocale("en;q=0.5, uk;q=0.9")).toBe("uk");
    expect(negotiateLocale("fr-FR,fr;q=0.9")).toBe("fr");
    expect(negotiateLocale("en-GB;q=0.7,de;q=0.9")).toBe("en");
  });

  it("ignores languages with q=0", () => {
    expect(negotiateLocale("ru;q=0,en;q=0.5")).toBe("en");
  });
});

describe("alternates (hreflang)", () => {
  it("builds a canonical URL and language links for the home page", () => {
    const alt = alternatesFor("ru");
    expect(alt.canonical).toBe("/ru");
    expect(alt.languages).toEqual({
      fr: "/",
      en: "/en",
      ru: "/ru",
      uk: "/uk",
      "x-default": "/",
    });
  });

  it("keeps the page path in every language link", () => {
    const alt = alternatesFor("uk", "/mentions-legales");
    expect(alt.canonical).toBe("/uk/mentions-legales");
    expect(alt.languages.en).toBe("/en/mentions-legales");
    expect(alt.languages.fr).toBe("/mentions-legales");
    expect(alt.languages["x-default"]).toBe("/mentions-legales");
  });
});
