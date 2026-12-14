"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Locale } from "@/i18n/config";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";

export type NavItem = {
  href: string;
  icon: string;
  label: string;
  /** 이 메뉴에 속한 다른 페이지의 주소. 분야 메뉴는 그 분야의 프로젝트 상세 주소를 넣는다. */
  children?: string[];
};

/** 맨 아래에 두는 바깥 링크 버튼 */
export type ProfileLink = { href: string; label: string; handle: string };

type SidebarProps = {
  locale: Locale;
  title: string;
  /** 사이트 이름 앞에 붙는 심볼 */
  icon: React.ReactNode;
  items: NavItem[];
  github?: ProfileLink;
  labels: {
    /** 메뉴의 화면 낭독기용 이름. 화면에는 보이지 않는다. */
    pages: string;
    language: string;
    theme: string;
    openMenu: string;
    closeMenu: string;
  };
};

/** Notion 의 왼쪽 페이지 목록. 좁은 화면에서는 위쪽 막대와 서랍으로 바뀐다. */
export function Sidebar({ locale, title, icon, items, github, labels }: SidebarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const home = `/${locale}`;

  function isActive(item: NavItem) {
    if (item.href === home) return pathname === home;
    return (
      pathname === item.href ||
      pathname.startsWith(`${item.href}/`) ||
      Boolean(item.children?.includes(pathname))
    );
  }

  return (
    <>
      <header className="sticky top-0 z-30 flex h-12 items-center gap-2 border-b border-line bg-bg px-3 md:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={labels.openMenu}
          aria-expanded={open}
          className="flex h-8 w-8 items-center justify-center rounded-md text-muted hover:bg-hover"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
        <Link href={home} className="flex min-w-0 flex-1 items-center gap-1.5 text-sm font-medium">
          <span className="shrink-0 text-[1.25em] leading-none" aria-hidden="true">{icon}</span>
          <span className="truncate">{title}</span>
        </Link>
        <ThemeToggle label={labels.theme} />
      </header>

      {open && (
        <button
          type="button"
          aria-label={labels.closeMenu}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-line bg-surface transition-transform md:sticky md:top-0 md:z-auto md:h-screen md:shrink-0 md:translate-x-0 ${
          open ? "translate-x-0" : "invisible -translate-x-full md:visible"
        }`}
      >
        <div className="flex h-12 items-center gap-2 px-3">
          <Link
            href={home}
            onClick={() => setOpen(false)}
            className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md px-2 py-1 text-sm font-semibold hover:bg-hover"
          >
            <span className="shrink-0 text-[1.25em] leading-none" aria-hidden="true">{icon}</span>
            <span className="truncate">{title}</span>
          </Link>
          <div className="hidden md:block">
            <ThemeToggle label={labels.theme} />
          </div>
        </div>

        {/* 목록 위에 묶음 제목은 달지 않는다. labels.pages 는 화면 낭독기용 이름으로만 쓴다. */}
        <nav aria-label={labels.pages} className="flex-1 overflow-y-auto px-2 py-2">
          <ul>
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item) ? "page" : undefined}
                  className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-sm ${
                    isActive(item)
                      ? "bg-active font-medium text-fg"
                      : "text-muted hover:bg-hover"
                  }`}
                >
                  <span aria-hidden="true">{item.icon}</span>
                  <span className="truncate">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-line px-3 py-3">
          <p className="pb-1.5 text-xs font-medium text-faint">{labels.language}</p>
          <LanguageSwitcher current={locale} label={labels.language} />
        </div>

        {github && (
          <div className="border-t border-line p-3">
            <a
              href={github.href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 rounded-lg bg-fg px-3 py-3 text-bg transition-opacity hover:opacity-85"
            >
              <svg viewBox="0 0 24 24" className="h-8 w-8 shrink-0" fill="currentColor" aria-hidden="true">
                <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.1c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
              </svg>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm leading-5 font-semibold">{github.label}</span>
                <span className="block truncate text-xs leading-4 opacity-70">@{github.handle}</span>
              </span>
              <span className="text-sm" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        )}
      </aside>
    </>
  );
}
