"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { IconName } from "@/lib/icons";
import { GitHubMark, Icon } from "./icon";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";

export type NavItem = {
  href: string;
  /** src/lib/icons.ts 의 아이콘 이름 */
  icon: IconName;
  label: string;
  /** 이 메뉴에 속한 다른 페이지의 주소. 분야 메뉴는 그 분야의 프로젝트 상세 주소를 넣는다. */
  children?: string[];
};

/** 맨 아래에 두는 바깥 링크 버튼 */
export type ProfileLink = { href: string; label: string; handle: string };

type SidebarProps = {
  locale: Locale;
  /** 맨 위 이름. 사이트 심볼 옆에 굵게 나온다. */
  title: string;
  /** 이름 아래의 한 줄 소개 */
  subtitle?: string;
  /** 이름 앞에 붙는 심볼 */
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

/**
 * Notion 의 왼쪽 페이지 목록. 좁은 화면에서는 위쪽 막대와 서랍으로 바뀐다.
 * 열린 페이지를 표시하는 회색 바탕은 페이지를 옮길 때 새 항목으로 미끄러져 간다.
 */
export function Sidebar({ locale, title, subtitle, icon, items, github, labels }: SidebarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const home = `/${locale}`;
  const navRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  function isActive(item: NavItem) {
    if (item.href === home) return pathname === home;
    return (
      pathname === item.href ||
      pathname.startsWith(`${item.href}/`) ||
      Boolean(item.children?.includes(pathname))
    );
  }

  // 열린 페이지의 메뉴 항목 위치를 재서 회색 바탕(.nav-indicator)을 그리로 옮긴다.
  // 처음 자리를 잡을 때는 그대로 놓고, 그다음 페이지 이동부터 미끄러지게 한다.
  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const current = nav.querySelector<HTMLElement>('[aria-current="page"]');
    if (!current) {
      delete nav.dataset.indicator;
      return;
    }
    nav.style.setProperty("--nav-y", `${current.offsetTop}px`);
    nav.style.setProperty("--nav-h", `${current.offsetHeight}px`);
    if (nav.dataset.indicator) return;
    nav.dataset.indicator = "placed";
    const frame = requestAnimationFrame(() => {
      nav.dataset.indicator = "glide";
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  // 서랍이 열려 있으면 Esc 로 닫는다.
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function openDrawer() {
    setOpen(true);
    // 서랍이 보이게 된 다음 닫기 버튼에 초점을 둔다.
    requestAnimationFrame(() => closeButtonRef.current?.focus());
  }

  function closeDrawer() {
    setOpen(false);
    menuButtonRef.current?.focus();
  }

  return (
    <>
      <header className="sticky top-0 z-30 flex h-12 items-center gap-2 border-b border-line bg-bg/85 px-3 backdrop-blur-md md:hidden">
        <button
          ref={menuButtonRef}
          type="button"
          onClick={openDrawer}
          aria-label={labels.openMenu}
          aria-expanded={open}
          className="flex h-8 w-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-hover hover:text-fg"
        >
          <Icon name="menu" className="text-xl" />
        </button>
        <Link href={home} className="flex min-w-0 flex-1 items-center gap-2 text-sm font-semibold">
          <span className="shrink-0 text-[1.375em] leading-none" aria-hidden="true">
            {icon}
          </span>
          <span className="truncate">{title}</span>
        </Link>
        <ThemeToggle label={labels.theme} />
      </header>

      <div
        aria-hidden="true"
        onClick={closeDrawer}
        className={`fixed inset-0 z-40 bg-overlay/50 transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        data-drawer={open ? "open" : "closed"}
        // 열 때는 바로 보이게 해서 닫기 버튼에 초점을 줄 수 있게 하고, 닫을 때는 미끄러져 나간 뒤에 숨긴다.
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-line bg-surface duration-300 ease-glide md:sticky md:top-0 md:z-auto md:h-screen md:shrink-0 md:translate-x-0 ${
          open
            ? "translate-x-0 transition-[translate]"
            : "invisible -translate-x-full transition-[translate,visibility] md:visible"
        }`}
      >
        <div className="flex items-center gap-1 px-2 pt-2 pb-1">
          <Link
            href={home}
            onClick={() => setOpen(false)}
            className="flex min-w-0 flex-1 items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-hover"
          >
            <span className="shrink-0 text-[1.75rem] leading-none" aria-hidden="true">
              {icon}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm leading-5 font-semibold">{title}</span>
              {subtitle && <span className="block truncate text-xs leading-4 text-muted">{subtitle}</span>}
            </span>
          </Link>
          <div className="hidden md:block">
            <ThemeToggle label={labels.theme} />
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeDrawer}
            aria-label={labels.closeMenu}
            className="flex h-8 w-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-hover hover:text-fg md:hidden"
          >
            <Icon name="close" className="text-lg" />
          </button>
        </div>

        {/* 목록 위에 묶음 제목은 달지 않는다. labels.pages 는 화면 낭독기용 이름으로만 쓴다. */}
        <nav aria-label={labels.pages} className="thin-scrollbar flex-1 overflow-y-auto px-2 py-2">
          <div ref={navRef} className="relative">
            <span className="nav-indicator" aria-hidden="true" />
            <ul className="flex flex-col gap-0.5">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(item) ? "page" : undefined}
                    className="nav-link relative flex h-9 items-center gap-2.5 rounded-md px-2.5 text-[0.9375rem]"
                  >
                    <Icon name={item.icon} className="text-lg" />
                    <span className="truncate">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="border-t border-line px-3 py-3">
          <p className="pb-2 text-xs font-medium text-faint">{labels.language}</p>
          <LanguageSwitcher current={locale} label={labels.language} />
        </div>

        {github && (
          <div className="border-t border-line p-3">
            <a
              href={github.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2.5 rounded-lg bg-fg px-3 py-3 text-bg transition-[opacity,scale] duration-150 hover:opacity-90 active:scale-[0.98]"
            >
              <GitHubMark className="text-[2rem]" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm leading-5 font-semibold">{github.label}</span>
                <span className="block truncate text-xs leading-4 opacity-70">@{github.handle}</span>
              </span>
              <Icon
                name="arrowUpRight"
                className="text-base transition-transform duration-300 ease-glide group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        )}
      </aside>
    </>
  );
}
