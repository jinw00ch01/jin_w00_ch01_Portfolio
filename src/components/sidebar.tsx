"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Locale } from "@/i18n/config";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";

export type NavItem = { href: string; icon: string; label: string };

type SidebarProps = {
  locale: Locale;
  title: string;
  icon: string;
  items: NavItem[];
  labels: {
    pages: string;
    language: string;
    theme: string;
    openMenu: string;
    closeMenu: string;
  };
};

/** Notion 의 왼쪽 페이지 목록. 좁은 화면에서는 위쪽 막대와 서랍으로 바뀐다. */
export function Sidebar({ locale, title, icon, items, labels }: SidebarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const home = `/${locale}`;

  function isActive(href: string) {
    return href === home ? pathname === home : pathname.startsWith(href);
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
        <Link href={home} className="min-w-0 flex-1 truncate text-sm font-medium">
          <span className="mr-1.5" aria-hidden="true">{icon}</span>
          {title}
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
            className="min-w-0 flex-1 truncate rounded-md px-2 py-1 text-sm font-semibold hover:bg-hover"
          >
            <span className="mr-1.5" aria-hidden="true">{icon}</span>
            {title}
          </Link>
          <div className="hidden md:block">
            <ThemeToggle label={labels.theme} />
          </div>
        </div>

        <nav aria-label={labels.pages} className="flex-1 overflow-y-auto px-2 py-2">
          <p className="px-2 pb-1 text-xs font-medium text-faint">{labels.pages}</p>
          <ul>
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-sm ${
                    isActive(item.href)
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
      </aside>
    </>
  );
}
