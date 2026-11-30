export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";

/** 방문자가 고른 테마. 고른 적이 없으면 기기 설정을 따른다. */
export function resolveTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // 저장소를 쓸 수 없으면 기기 설정만 본다.
  }
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** <html data-theme> 에 테마를 적용한다. */
export function applyTheme(theme: Theme = resolveTheme()) {
  document.documentElement.setAttribute("data-theme", theme);
}

/** 테마를 바꾸고 선택을 브라우저에 기억한다. */
export function setTheme(theme: Theme) {
  applyTheme(theme);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // 저장소를 쓸 수 없으면 이번 방문에만 적용한다.
  }
}

/**
 * 첫 화면이 그려지기 전에 테마를 적용하는 인라인 스크립트. resolveTheme 과 같은 규칙이다.
 * 페이지를 처음 열 때만 실행되므로, 그 뒤의 화면 전환은 ThemeKeeper 가 맡는다.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
