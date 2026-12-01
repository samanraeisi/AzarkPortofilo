import type { Locale } from "@/lib/locale";
import type { Dictionary } from "./en";
import { enDictionary } from "./en";
import { faDictionary } from "./fa";

const dictionaries: Record<Locale, Dictionary> = {
  en: enDictionary,
  fa: faDictionary,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
