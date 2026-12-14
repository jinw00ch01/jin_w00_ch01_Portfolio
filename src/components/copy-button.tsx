"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icon";

/**
 * 글자를 클립보드에 복사하는 작은 버튼. 복사하면 2초 동안 확인 표시로 바뀐다.
 * 클립보드를 쓸 수 없는 브라우저에서는 아무 일도 하지 않는다(옆의 링크는 그대로 쓸 수 있다).
 */
export function CopyButton({ value, labels }: { value: string; labels: { copy: string; copied: string } }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return;
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-xs transition-[color,background-color,scale] duration-150 active:scale-95 ${
        copied ? "bg-accent-soft text-accent" : "text-muted hover:bg-hover hover:text-fg"
      }`}
    >
      <Icon name={copied ? "check" : "copy"} className="text-sm" />
      <span aria-live="polite">{copied ? labels.copied : labels.copy}</span>
    </button>
  );
}
