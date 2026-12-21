import { defaultLocale, locales, localePath, type Locale } from "./config";

export function alternatesFor(locale: Locale, path = "") {
  const languages: Record<string, string> = {};
  for (const code of locales) {
    languages[code] = localePath(code, path);
  }
  languages["x-default"] = localePath(defaultLocale, path);
  return { canonical: localePath(locale, path), languages };
}
