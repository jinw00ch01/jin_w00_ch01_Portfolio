"use client";

import { useLayoutEffect } from "react";
import { applyTheme } from "@/lib/theme";

/**
 * 언어를 바꾸면 <html> 이 새로 만들어져 data-theme 이 사라진다.
 * 새 화면이 그려지기 전에 고른 테마를 다시 적용해 테마가 유지되게 한다.
 */
export function ThemeKeeper() {
  useLayoutEffect(() => {
    applyTheme();
  }, []);
  return null;
}
