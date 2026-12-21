import type { Locale } from "./config";
import { en } from "./dictionaries/en";
import { fr } from "./dictionaries/fr";
import { ru } from "./dictionaries/ru";
import { uk } from "./dictionaries/uk";
import type { Dictionary } from "./types";

export { alternatesFor } from "./alternates";

export const dictionaries: Record<Locale, Dictionary> = { fr, en, ru, uk };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
