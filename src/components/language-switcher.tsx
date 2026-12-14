"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeNames, locales, switchLocalePath, type Locale } from "@/i18n/config";

/** 지금 보고 있는 페이지를 같은 위치의 다른 언어 페이지로 바꾼다. 네 칸짜리 선택 막대로 보인다. */
export function LanguageSwitcher({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className="grid grid-cols-4 gap-0.5 rounded-lg bg-hover p-0.5">
      {locales.map((locale) => (
        <Link
          key={locale}
          href={switchLocalePath(pathname, locale)}
          hrefLang={locale}
          lang={locale}
          aria-current={locale === current ? "true" : undefined}
          className={`truncate rounded-md px-1 py-1 text-center text-xs transition-colors ${
            locale === current
              ? "bg-raised font-medium text-fg shadow-card"
              : "text-muted hover:bg-hover hover:text-fg"
          }`}
        >
          {localeNames[locale]}
        </Link>
      ))}
    </nav>
  );
}
