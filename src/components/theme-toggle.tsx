"use client";

import { switchTheme } from "@/lib/theme";
import { Icon } from "./icon";

/** 밝은 테마와 어두운 테마를 바꾸고 선택을 브라우저에 기억한다. */
export function ThemeToggle({ label }: { label: string }) {
  function toggle() {
    const current = document.documentElement.getAttribute("data-theme");
    switchTheme(current === "dark" ? "light" : "dark");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="relative flex h-8 w-8 items-center justify-center rounded-md text-muted transition-[color,background-color,scale] duration-150 hover:bg-hover hover:text-fg active:scale-90"
    >
      <Icon name="moon" className="theme-icon theme-icon-moon absolute text-base" />
      <Icon name="sun" className="theme-icon theme-icon-sun absolute text-base" />
    </button>
  );
}
