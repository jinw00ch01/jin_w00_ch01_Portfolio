import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { locales, matchLocale } from "@/i18n/config";

/** 언어 접두사가 없는 주소를 방문자의 브라우저 언어에 맞는 주소로 보낸다. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return;

  const locale = matchLocale(request.headers.get("accept-language"));
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // API, Next 내부 경로, 확장자가 있는 정적 파일은 건너뛴다.
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
