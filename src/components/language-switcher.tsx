"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeNames, locales, switchLocalePath, type Locale } from "@/i18n/config";

/** 지금 보고 있는 페이지를 같은 위치의 다른 언어 페이지로 바꾼다. */
export function LanguageSwitcher({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className="flex flex-wrap gap-1">
      {locales.map((locale) => (
        <Link
          key={locale}
          href={switchLocalePath(pathname, locale)}
          hrefLang={locale}
          lang={locale}
          aria-current={locale === current ? "true" : undefined}
          className={
            locale === current
              ? "rounded-md bg-active px-2 py-1 text-xs font-medium text-fg"
              : "rounded-md px-2 py-1 text-xs text-muted hover:bg-hover"
          }
        >
          {localeNames[locale]}
        </Link>
      ))}
    </nav>
  );
}
