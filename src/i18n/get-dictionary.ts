import { en } from "@/i18n/en";
import { fr } from "@/i18n/fr";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

const dictionaries: Record<Locale, Dictionary> = { fr, en };

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
