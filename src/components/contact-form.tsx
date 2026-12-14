"use client";

import { useState } from "react";
import { Icon, Spinner } from "./icon";

type Labels = {
  name: string;
  email: string;
  message: string;
  send: string;
  sending: string;
  success: string;
  error: string;
  unavailable: string;
};

type Status = "idle" | "sending" | "success" | "error" | "unavailable";

/**
 * 문의 양식. POST /api/contact 로 { name, email, message } 를 JSON 으로 보낸다.
 * 서버가 501 을 돌려주면 아직 준비 중이라는 안내를 보여 준다.
 *
 * topic 은 사람에게 보이지 않는 함정 칸이다. 자동 프로그램이 채우면 서버가 그 문의를 버린다.
 */
export function ContactForm({ labels }: { labels: Labels }) {
  const [status, setStatus] = useState<Status>("idle");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        form.reset();
        setStatus("success");
      } else {
        setStatus(response.status === 501 ? "unavailable" : "error");
      }
    } catch {
      setStatus("error");
    }
  }

  const fieldClass =
    "w-full rounded-lg border border-line-strong bg-bg px-3 py-2.5 text-sm transition-[border-color,box-shadow] duration-150 placeholder:text-faint focus:border-accent focus:ring-3 focus:ring-accent-soft focus:outline-none";
  const labelClass = "flex flex-col gap-1.5 text-sm";
  const nameClass = "text-[0.8125rem] font-medium text-muted";

  return (
    <form onSubmit={submit} className="flex flex-col gap-5">
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input name="topic" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className={labelClass}>
          <span className={nameClass}>{labels.name}</span>
          <input name="name" required maxLength={100} autoComplete="name" className={fieldClass} />
        </label>
        <label className={labelClass}>
          <span className={nameClass}>{labels.email}</span>
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={fieldClass} />
        </label>
      </div>
      <label className={labelClass}>
        <span className={nameClass}>{labels.message}</span>
        <textarea name="message" required maxLength={5000} rows={6} className={`${fieldClass} resize-y`} />
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center gap-2 rounded-lg bg-accent-fill px-4 py-2 text-sm font-medium text-on-accent transition-[filter,scale] duration-150 hover:brightness-110 active:scale-[0.98] disabled:opacity-70"
        >
          {status === "sending" && <Spinner />}
          {status === "sending" ? labels.sending : labels.send}
        </button>
        {/* 보낸 결과. 성공은 초록, 실패는 주황 태그 색으로 앞에 표시를 단다. */}
        <p role="status" className="flex items-center gap-1.5 text-sm text-muted">
          {status === "success" && (
            <>
              <span className="flex" style={{ color: "var(--tag-green-fg)" }}>
                <Icon name="check" className="text-base" />
              </span>
              {labels.success}
            </>
          )}
          {status === "error" && (
            <>
              <span className="flex" style={{ color: "var(--tag-orange-fg)" }}>
                <Icon name="close" className="text-base" />
              </span>
              {labels.error}
            </>
          )}
          {status === "unavailable" && labels.unavailable}
        </p>
      </div>
    </form>
  );
}
