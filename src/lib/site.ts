import type { Metadata } from "next";
import { htmlLang, locales, type Locale } from "@/i18n/config";

/**
 * 사이트의 공개 주소(끝에 "/" 없음).
 *
 * 1. NEXT_PUBLIC_SITE_URL: 직접 정한 주소. 운영 도메인과 다른 주소를 대표로 쓸 때만 넣는다.
 * 2. VERCEL_PROJECT_PRODUCTION_URL: Vercel 이 빌드할 때 넣어 주는 운영 주소. 커스텀 도메인이 있으면 그중 가장 짧은 것(지금은 jinw00ch01.com)이 들어온다.
 * 3. 둘 다 없으면 로컬 개발 주소.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

/** "/projects" 같은 언어 없는 경로를 "/en/projects" 로 만든다. 홈은 "" 를 넘긴다. */
export function localePath(locale: Locale, path = ""): string {
  return `/${locale}${path}`;
}

/**
 * 같은 페이지의 언어별 주소. 검색 엔진에 알려 주는 hreflang 값이 된다.
 * x-default 는 언어 접두사가 없는 주소로, 기본 언어(영어) 주소로 이동시킨다.
 */
export function languageAlternates(path = ""): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((lang) => [htmlLang[lang], localePath(lang, path)])),
    "x-default": path || "/",
  };
}

/**
 * 링크를 공유할 때 미리보기에 뜨는 이미지 (1200×630). public/ 안의 정적 파일이고 네 언어가 같이 쓴다.
 * 이미지 안의 글자는 영어뿐이다. 미리보기의 제목과 설명 글은 페이지 언어에 맞춰 따로 나간다.
 *
 * 그림을 바꿀 때는 파일 이름의 번호를 올려 새 파일로 넣는다.
 * 카카오톡 같은 메신저는 이미지 주소가 같으면 예전 그림을 계속 보여 주기 때문이다.
 */
const shareImage = { path: "/og/preview-v2.jpg", width: 1200, height: 630 };

/** Open Graph 의 og:locale 값 */
const ogLocale: Record<Locale, string> = {
  ko: "ko_KR",
  en: "en_US",
  zh: "zh_CN",
  ja: "ja_JP",
};

/**
 * 페이지 하나의 검색·공유 메타데이터.
 * 대표 주소(canonical), 언어별 대체 주소(hreflang), 공유 미리보기(Open Graph, X 카드)를 한 번에 만든다.
 *
 * openGraph 는 상위 레이아웃 값과 합쳐지지 않고 통째로 바뀌므로, 페이지마다 이 함수로 전부 채운다.
 */
export function pageMetadata({
  locale,
  path = "",
  title,
  description,
  siteName,
  type = "website",
}: {
  locale: Locale;
  /** 언어 없는 경로. 홈은 "", 그 밖에는 "/projects" 처럼 "/" 로 시작한다. */
  path?: string;
  title: string;
  description: string;
  siteName: string;
  type?: "website" | "article" | "profile";
}): Metadata {
  const url = localePath(locale, path);
  const image = {
    url: shareImage.path,
    width: shareImage.width,
    height: shareImage.height,
    alt: siteName,
  };
  return {
    description,
    alternates: {
      canonical: url,
      languages: languageAlternates(path),
    },
    openGraph: {
      title,
      description,
      url,
      siteName,
      type,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((lang) => lang !== locale).map((lang) => ogLocale[lang]),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
