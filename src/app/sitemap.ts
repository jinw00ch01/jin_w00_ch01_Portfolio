import type { MetadataRoute } from "next";
import { defaultLocale, locales } from "@/i18n/config";
import { getActiveSectors, getProfile, getProjectSlugs } from "@/lib/content";
import { getSiteUrl, languageAlternates, localePath } from "@/lib/site";

/** 검색 엔진용 사이트맵. 모든 페이지를 언어별 주소와 함께 싣는다. */
export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const sectors = getActiveSectors().map((id) => `/${id}`);
  const paths = [
    "",
    ...sectors,
    "/skills",
    ...(getProfile(defaultLocale).certifications.length > 0 ? ["/certifications"] : []),
    "/contact",
    ...getProjectSlugs().map((slug) => `/projects/${slug}`),
  ];

  return paths.flatMap((path) => {
    const languages = Object.fromEntries(
      Object.entries(languageAlternates(path)).map(([lang, href]) => [lang, `${siteUrl}${href}`]),
    );
    return locales.map((locale) => ({
      url: `${siteUrl}${localePath(locale, path)}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : sectors.includes(path) ? 0.9 : 0.7,
      alternates: { languages },
    }));
  });
}
