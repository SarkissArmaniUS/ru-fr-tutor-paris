import { describe, expect, it } from "vitest";
import { locales } from "../src/i18n/config";
import { extra } from "../src/i18n/extra";

function leafPaths(value: unknown, prefix = ""): string[] {
  if (value === null || typeof value !== "object") return [prefix];
  return Object.entries(value).flatMap(([key, child]) =>
    leafPaths(child, prefix ? `${prefix}.${key}` : key),
  );
}

function leafValues(value: unknown): unknown[] {
  if (value === null || typeof value !== "object") return [value];
  return Object.values(value).flatMap((child) => leafValues(child));
}

describe("extra copy", () => {
  const reference = leafPaths(extra.fr).sort();

  it.each(locales)("%s has exactly the same keys as fr", (locale) => {
    expect(leafPaths(extra[locale]).sort()).toEqual(reference);
  });

  it.each(locales)("%s has no empty strings", (locale) => {
    for (const value of leafValues(extra[locale])) {
      expect(typeof value === "string" && value.trim().length > 0).toBe(true);
    }
  });
});
