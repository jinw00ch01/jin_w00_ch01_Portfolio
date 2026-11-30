"use client";

import { useState } from "react";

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
    "w-full rounded-md border border-line-strong bg-bg px-3 py-2 text-sm placeholder:text-faint";

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input name="topic" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="flex flex-col gap-1 text-sm">
        <span className="text-muted">{labels.name}</span>
        <input name="name" required maxLength={100} autoComplete="name" className={fieldClass} />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        <span className="text-muted">{labels.email}</span>
        <input name="email" type="email" required maxLength={200} autoComplete="email" className={fieldClass} />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        <span className="text-muted">{labels.message}</span>
        <textarea name="message" required maxLength={5000} rows={6} className={fieldClass} />
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
        >
          {status === "sending" ? labels.sending : labels.send}
        </button>
        <p role="status" className="text-sm text-muted">
          {status === "success" && labels.success}
          {status === "error" && labels.error}
          {status === "unavailable" && labels.unavailable}
        </p>
      </div>
    </form>
  );
}
