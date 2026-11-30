import type { Locale } from "./config";
import ko from "./dictionaries/ko.json";
import en from "./dictionaries/en.json";
import zh from "./dictionaries/zh.json";
import ja from "./dictionaries/ja.json";

/** 화면 고정 문구. ko.json이 기준이고 나머지 언어는 같은 키를 모두 가져야 한다. */
export type Dictionary = typeof ko;

const dictionaries: Record<Locale, Dictionary> = { ko, en, zh, ja };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
