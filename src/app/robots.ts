import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

/** 검색 엔진 수집 규칙. 페이지는 모두 허용하고 문의 API 만 막는다. */
export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
