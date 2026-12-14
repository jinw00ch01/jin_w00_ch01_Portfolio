"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Icon } from "./icon";

type Labels = { close: string; previous: string; next: string; original: string };

/** 창에 띄울 그림 한 장. 본문 그림 링크(a[data-viewer])의 속성에서 읽는다. */
type Shot = { src: string; caption: string; width: number; height: number };

function readShot(link: HTMLAnchorElement): Shot {
  return {
    src: link.getAttribute("href") ?? "",
    caption: link.dataset.caption ?? "",
    width: Number(link.dataset.width) || 16,
    height: Number(link.dataset.height) || 9,
  };
}

const glide = "cubic-bezier(0.2, 0.8, 0.2, 1)";

function prefersReducedMotion() {
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * 상세 페이지 본문 그림을 크게 보는 창. 본문 그림 링크(a[data-viewer])를 누르면 열린다.
 * 링크 주소는 원본 그림이라서 스크립트가 없어도 그림은 열린다.
 * 창은 누른 그림 자리에서 커지며 열리고, ← → 와 좌우 밀기로 같은 페이지의 다른 그림으로 넘긴다.
 * Esc, 닫기 버튼, 그림 바깥을 누르면 닫히고 초점은 누른 그림으로 돌아간다.
 */
export function ImageViewer({ labels }: { labels: Labels }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const originRef = useRef<HTMLAnchorElement | null>(null);
  const closingRef = useRef(false);
  const swipeRef = useRef<number | null>(null);
  const [shots, setShots] = useState<Shot[]>([]);
  const [index, setIndex] = useState(0);
  // 창을 열 때마다 늘어나는 번호. 이 값이 바뀌면 창을 띄우고 여는 움직임을 시작한다.
  const [openCount, setOpenCount] = useState(0);

  // 본문 그림 링크의 클릭을 가로채 창을 연다. 새 탭으로 열려는 클릭(Ctrl, ⌘, 가운데 단추)은 그대로 둔다.
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[data-viewer]");
      if (!link) return;
      event.preventDefault();
      const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("a[data-viewer]"));
      originRef.current = link;
      setShots(links.map(readShot));
      setIndex(Math.max(0, links.indexOf(link)));
      setOpenCount((count) => count + 1);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // 그림이 그려진 다음 창을 띄우고, 누른 그림의 자리와 크기에서 시작해 제자리로 커지게 한다.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const frame = frameRef.current;
    if (openCount === 0 || !dialog || !frame) return;
    if (!dialog.open) dialog.showModal();
    closeButtonRef.current?.focus();
    closingRef.current = false;
    if (prefersReducedMotion()) return;
    dialog.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
    const origin = originRef.current?.getBoundingClientRect();
    const target = frame.getBoundingClientRect();
    if (!origin || target.width === 0) return;
    const dx = origin.left + origin.width / 2 - (target.left + target.width / 2);
    const dy = origin.top + origin.height / 2 - (target.top + target.height / 2);
    const scale = origin.width / target.width;
    frame.animate(
      [{ transform: `translate(${dx}px, ${dy}px) scale(${scale})` }, { transform: "none" }],
      { duration: 420, easing: glide },
    );
  }, [openCount]);

  const shot = shots[index];
  const total = shots.length;

  function go(step: number) {
    setIndex((current) => Math.min(total - 1, Math.max(0, current + step)));
  }

  function close() {
    const dialog = dialogRef.current;
    if (!dialog || closingRef.current) return;
    closingRef.current = true;
    const finish = () => {
      dialog.close();
      closingRef.current = false;
      originRef.current?.focus({ preventScroll: true });
    };
    if (prefersReducedMotion()) {
      finish();
      return;
    }
    dialog.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: "ease-in" }).onfinish = finish;
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    }
  }

  // 그림 바깥(어두운 막)을 누르면 닫는다.
  function onBackdropClick(event: React.MouseEvent) {
    if (event.target === event.currentTarget) close();
  }

  // 손가락으로 좌우로 밀면 다음·이전 그림
  function onPointerDown(event: React.PointerEvent) {
    swipeRef.current = event.pointerType === "mouse" ? null : event.clientX;
  }

  function onPointerUp(event: React.PointerEvent) {
    if (swipeRef.current === null) return;
    const distance = event.clientX - swipeRef.current;
    swipeRef.current = null;
    if (Math.abs(distance) > 48) go(distance < 0 ? 1 : -1);
  }

  const control =
    "flex h-10 w-10 items-center justify-center rounded-full text-on-overlay transition-colors hover:bg-overlay-hover disabled:pointer-events-none disabled:opacity-30";

  return (
    <dialog
      ref={dialogRef}
      aria-label={shot?.caption}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onKeyDown={onKeyDown}
      className="viewer fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-overlay p-0 text-on-overlay backdrop-blur-sm"
    >
      {shot && (
        <div className="flex h-full flex-col" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
          <div className="flex shrink-0 items-center gap-1 px-3 py-2">
            <p className="flex-1 px-2 text-sm text-on-overlay-muted tabular-nums">
              {index + 1} / {total}
            </p>
            <a
              href={shot.src}
              target="_blank"
              rel="noreferrer"
              aria-label={labels.original}
              title={labels.original}
              className={control}
            >
              <Icon name="arrowUpRight" className="text-lg" />
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={close}
              aria-label={labels.close}
              title={labels.close}
              className={control}
            >
              <Icon name="close" className="text-xl" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-16" onClick={onBackdropClick}>
            <div
              ref={frameRef}
              className="relative overflow-hidden rounded-md"
              style={{
                aspectRatio: `${shot.width} / ${shot.height}`,
                width: `min(100%, ${shot.width}px, calc((100dvh - 10rem) * ${shot.width / shot.height}))`,
              }}
            >
              <Image
                key={shot.src}
                src={shot.src}
                alt={shot.caption}
                fill
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="fade-enter object-contain"
              />
            </div>
            <button
              type="button"
              onClick={() => go(-1)}
              disabled={index === 0}
              aria-label={labels.previous}
              title={labels.previous}
              className={`${control} absolute top-1/2 left-2 -translate-y-1/2 bg-overlay sm:left-4`}
            >
              <Icon name="chevronLeft" className="text-2xl" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              disabled={index === total - 1}
              aria-label={labels.next}
              title={labels.next}
              className={`${control} absolute top-1/2 right-2 -translate-y-1/2 bg-overlay sm:right-4`}
            >
              <Icon name="chevronRight" className="text-2xl" />
            </button>
          </div>

          <p className="mx-auto w-full max-w-2xl shrink-0 px-5 pt-3 pb-5 text-center text-sm leading-relaxed text-on-overlay-muted">
            {shot.caption}
          </p>
        </div>
      )}
    </dialog>
  );
}
