export const locales = ["ko", "en", "zh", "ja"] as const;

export type Locale = (typeof locales)[number];

/** 번역이 없을 때 기준이 되는 언어. content/*.json 원본도 이 언어로 쓴다. */
export const defaultLocale = "ko" satisfies Locale;

export const localeNames: Record<Locale, string> = {
  ko: "한국어",
  en: "English",
  zh: "中文",
  ja: "日本語",
};

/** <html lang> 값. 중국어는 간체를 기준으로 한다. */
export const htmlLang: Record<Locale, string> = {
  ko: "ko",
  en: "en",
  zh: "zh-Hans",
  ja: "ja",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Accept-Language 헤더에서 지원 언어를 고른다. 없으면 기본 언어. */
export function matchLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale;
  const ranked = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      const weight = q ? Number(q.trim().slice(2)) : 1;
      return { tag: tag.toLowerCase(), weight: Number.isNaN(weight) ? 0 : weight };
    })
    .filter((entry) => entry.tag && entry.weight > 0)
    .sort((a, b) => b.weight - a.weight);
  for (const { tag } of ranked) {
    const base = tag.split("-")[0];
    if (isLocale(base)) return base;
  }
  return defaultLocale;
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
