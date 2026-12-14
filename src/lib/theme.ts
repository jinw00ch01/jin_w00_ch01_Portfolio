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
 * 테마 버튼이 쓰는 전환. 브라우저가 화면 전환(View Transitions)을 지원하면 옛 화면과 새 화면을
 * 겹쳐 부드럽게 바꾼다. 움직임을 줄이도록 설정한 기기에서는 바로 바꾼다.
 * 전환하는 동안 <html data-theme-switch> 가 붙고, globals.css 가 이 표시로 화면 전체를 겹친다.
 */
export function switchTheme(theme: Theme) {
  const root = document.documentElement;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || typeof document.startViewTransition !== "function") {
    setTheme(theme);
    return;
  }
  root.dataset.themeSwitch = "";
  const transition = document.startViewTransition(() => setTheme(theme));
  transition.finished.finally(() => {
    delete root.dataset.themeSwitch;
  });
}

/**
 * 첫 화면이 그려지기 전에 테마를 적용하는 인라인 스크립트. resolveTheme 과 같은 규칙이다.
 * 페이지를 처음 열 때만 실행되므로, 그 뒤의 화면 전환은 ThemeKeeper 가 맡는다.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;
