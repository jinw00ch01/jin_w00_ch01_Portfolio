/** 지원 언어. 이 순서가 언어 전환기와 사이트맵의 순서가 된다. */
export const locales = ["en", "ko", "zh", "ja"] as const;

export type Locale = (typeof locales)[number];

/** 방문자에게 처음 보여 주는 언어. 언어 없는 주소는 이 언어의 주소로 보낸다. */
export const defaultLocale = "en" satisfies Locale;

/** content/*.json 원본을 쓰는 언어. 번역이 없는 필드는 이 언어의 원문이 나온다. */
export const sourceLocale = "ko" satisfies Locale;

export const localeNames: Record<Locale, string> = {
  en: "English",
  ko: "한국어",
  zh: "中文",
  ja: "日本語",
};

/** <html lang> 값. 중국어는 간체를 기준으로 한다. */
export const htmlLang: Record<Locale, string> = {
  en: "en",
  ko: "ko",
  zh: "zh-Hans",
  ja: "ja",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** 경로의 언어 접두사를 다른 언어로 바꾼다. */
export function switchLocalePath(pathname: string, next: Locale): string {
  const segments = pathname.split("/");
  if (segments[1] && isLocale(segments[1])) {
    segments[1] = next;
    return segments.join("/") || `/${next}`;
  }
  return `/${next}${pathname === "/" ? "" : pathname}`;
}
