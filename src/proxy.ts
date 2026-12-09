import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale, locales } from "@/i18n/config";
import { sectorIds } from "@/lib/types";

/**
 * 언어 접두사가 없는 주소를 기본 언어(영어) 주소로 보낸다.
 * 예전 프로젝트 목록 주소(/projects, /projects?sector=<분야>)는 분야 페이지나 홈으로 잇는다.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const segments = pathname.split("/").filter(Boolean);
  const locale = locales.find((item) => item === segments[0]);
  const rest = locale ? segments.slice(1) : segments;

  if (rest.length === 1 && rest[0] === "projects") {
    const url = request.nextUrl.clone();
    const sector = sectorIds.find((id) => id === url.searchParams.get("sector"));
    url.searchParams.delete("sector");
    url.pathname = `/${locale ?? defaultLocale}${sector ? `/${sector}` : ""}`;
    // 분야를 고르지 않은 목록은 홈의 분야별 프로젝트 자리로 보낸다.
    if (!sector) {
      url.search = "";
      url.hash = "projects";
    }
    return NextResponse.redirect(url, 308);
  }

  if (locale) return;

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // API, Next 내부 경로, 확장자가 있는 정적 파일은 건너뛴다.
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
