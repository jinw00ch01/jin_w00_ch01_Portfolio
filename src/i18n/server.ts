import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./config";

/** 주소의 [lang] 값을 지원 언어로 좁힌다. 지원하지 않는 값이면 404. */
export async function requireLocale(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}
