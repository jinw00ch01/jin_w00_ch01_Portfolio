"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** 글을 쓰거나 재생 위치를 옮기는 곳. 여기서 누른 화살표 키는 그 요소에 맡긴다. */
const keyOwners = "input, textarea, select, video, audio, [contenteditable='true'], [role='slider']";

/**
 * 프로젝트 상세 페이지에서 ← → 키로 같은 분야의 이전·다음 프로젝트로 간다.
 * 그림 보기 창이 열려 있거나, 입력 칸·영상에 초점이 있거나, 보조 키를 함께 누르면 움직이지 않는다.
 * 화면에 그리는 것은 없다. 키 안내는 이전·다음 링크의 aria-keyshortcuts 와 글자판 표시가 맡는다.
 */
export function ProjectKeys({ previous, next }: { previous?: string; next?: string }) {
  const router = useRouter();

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (document.querySelector("dialog[open]")) return;
      if ((event.target as Element | null)?.closest?.(keyOwners)) return;
      const href = event.key === "ArrowLeft" ? previous : event.key === "ArrowRight" ? next : undefined;
      if (!href) return;
      event.preventDefault();
      router.push(href);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [router, previous, next]);

  return null;
}
