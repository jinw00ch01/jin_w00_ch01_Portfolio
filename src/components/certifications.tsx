"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import type { Certification } from "@/lib/types";
import { Icon } from "./icon";

type Labels = {
  /** 그림의 대체 텍스트에서 자격증 이름 뒤에 붙는 말 */
  image: string;
  /** 상자 아래에 적는, 가린 항목 안내 */
  note: string;
  original: string;
  close: string;
};

/** 시행 기관과 날짜. 목록과 상자 머리말에 같은 모양으로 나온다. */
function Source({ item }: { item: Certification }) {
  return (
    <p className="text-sm text-muted">
      {item.issuer} ·{" "}
      <time dateTime={item.date} className="tabular-nums">
        {item.date.replaceAll("-", ".")}
      </time>
    </p>
  );
}

/**
 * 자격증과 어학 성적 목록. 한 줄을 누르면 그 증명서가 페이지 위에 상자로 열린다.
 * 이름은 증명서 그림으로 가는 링크라서, 스크립트가 없거나 Ctrl·⌘ 를 누른 채 누르면 새 탭에서 열린다.
 * 상자는 Esc, 닫기 버튼, 상자 바깥을 누르면 닫히고, 초점은 누른 이름으로 돌아간다.
 */
export function Certifications({ items, labels }: { items: Certification[]; labels: Labels }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const originRef = useRef<HTMLAnchorElement>(null);
  const titleId = useId();
  const [index, setIndex] = useState(0);
  const item = items[index];

  function open(event: React.MouseEvent<HTMLAnchorElement>, next: number) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    originRef.current = event.currentTarget;
    setIndex(next);
    const root = document.documentElement;
    root.style.setProperty("--scrollbar-width", `${window.innerWidth - root.clientWidth}px`);
    dialogRef.current?.showModal();
    closeButtonRef.current?.focus();
  }

  function close() {
    dialogRef.current?.close();
  }

  const control =
    "flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-muted transition-colors hover:bg-hover hover:text-fg";

  return (
    <>
      {/* 왼쪽 메뉴가 폭을 차지하므로 화면 폭 대신 목록의 폭을 보고 한 줄과 두 줄을 가른다. */}
      <ul className="@container">
        {items.map((entry, position) => (
          <li
            key={entry.id}
            className="certificate-row relative flex gap-3 border-b border-line px-2 py-3 transition-colors hover:bg-hover"
          >
            <Icon name="certificate" className="mt-0.5 text-xl text-muted" />
            <div className="flex min-w-0 flex-1 flex-col gap-x-6 gap-y-0.5 @3xl:flex-row @3xl:items-baseline @3xl:justify-between">
              {/* 링크를 줄 전체로 넓혀서 어디를 눌러도 열리게 한다. */}
              <a
                href={entry.image}
                target="_blank"
                rel="noreferrer"
                aria-haspopup="dialog"
                onClick={(event) => open(event, position)}
                className="self-start font-medium underline decoration-line-strong underline-offset-4 transition-colors after:absolute after:inset-0 hover:text-accent hover:decoration-accent @3xl:self-auto"
              >
                {entry.name}
              </a>
              <Source item={entry} />
            </div>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        onClose={() => originRef.current?.focus({ preventScroll: true })}
        className="certificate-box m-auto max-h-none max-w-none overflow-hidden rounded-xl bg-bg text-fg shadow-raise"
        style={{ "--certificate-ratio": item.width / item.height } as React.CSSProperties}
      >
        <div className="flex max-h-[calc(100dvh-1.5rem)] flex-col">
          <div className="flex shrink-0 gap-1 border-b border-line py-2 pr-2 pl-4">
            <div className="min-w-0 flex-1 py-1">
              <h2 id={titleId} className="leading-snug font-semibold">
                {item.name}
              </h2>
              <Source item={item} />
            </div>
            <a
              href={item.image}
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
          <div className="min-h-0 overflow-y-auto overscroll-contain bg-surface p-3 sm:p-4">
            <Image
              key={item.id}
              src={item.image}
              alt={`${item.name} ${labels.image}`}
              width={item.width}
              height={item.height}
              sizes="(min-width: 800px) 736px, 100vw"
              className="h-auto w-full rounded-sm bg-bg shadow-card"
            />
          </div>
          <p className="shrink-0 border-t border-line px-4 py-2.5 text-xs leading-relaxed text-muted">{labels.note}</p>
        </div>
      </dialog>
    </>
  );
}
