/**
 * 문의 양식이 호출하는 주소. 받은 내용을 Resend 로 사이트 주인의 메일함에 전달한다.
 *
 * 요청: POST, JSON { name: string, email: string, message: string, topic?: string }
 *       topic 은 사람에게 보이지 않는 함정 칸이다. 값이 있으면 자동 프로그램으로 본다.
 * 응답: 성공 200, 입력 오류 400, 다른 사이트에서 온 요청 403, 너무 잦은 요청 429,
 *       메일 전송 실패 502, 환경 변수가 없어 준비 중이면 501
 *
 * 환경 변수 (Vercel 프로젝트 설정에만 넣고 리포지토리에는 올리지 않는다):
 *   RESEND_API_KEY      Resend 에서 발급한 키
 *   CONTACT_TO_EMAIL    문의를 받을 주소. 도메인 인증 전에는 Resend 가입 주소만 받을 수 있다.
 *   CONTACT_FROM_EMAIL  (선택) 보내는 주소. 기본값은 Resend 의 시험용 주소.
 */

const limits = { name: 100, email: 200, message: 5000 };
const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const defaultFrom = "Portfolio Contact <onboarding@resend.dev>";

/** 같은 주소에서 10분 동안 보낼 수 있는 횟수. 서버 인스턴스마다 따로 세는 느슨한 제한이다. */
const rateLimit = { max: 5, windowMs: 10 * 60 * 1000 };
const recent = new Map<string, number[]>();

function tooMany(key: string, now: number): boolean {
  const times = (recent.get(key) ?? []).filter((time) => now - time < rateLimit.windowMs);
  if (times.length >= rateLimit.max) {
    recent.set(key, times);
    return true;
  }
  times.push(now);
  recent.set(key, times);
  if (recent.size > 1000) {
    for (const [entry, list] of recent) {
      if (list.every((time) => now - time >= rateLimit.windowMs)) recent.delete(entry);
    }
  }
  return false;
}

function fail(error: string, status: number) {
  return Response.json({ error }, { status });
}

function field(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text.length > 0 && text.length <= max ? text : null;
}

export async function POST(request: Request) {
  // 브라우저가 보낸 요청이면 Origin 이 우리 사이트여야 한다.
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && host) {
    let originHost: string | null = null;
    try {
      originHost = new URL(origin).host;
    } catch {
      originHost = null;
    }
    if (originHost !== host) return fail("forbidden", 403);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return fail("invalid_json", 400);
  }
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return fail("invalid_body", 400);
  }
  const input = body as Record<string, unknown>;

  // 함정 칸이 채워져 있으면 성공한 것처럼 답하고 아무것도 보내지 않는다.
  if (typeof input.topic === "string" && input.topic.trim() !== "") {
    return Response.json({ ok: true });
  }

  const name = field(input.name, limits.name);
  const email = field(input.email, limits.email);
  const message = field(input.message, limits.message);
  if (!name || !email || !message || !emailPattern.test(email)) {
    return fail("invalid_input", 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) return fail("not_configured", 501);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooMany(ip, Date.now())) return fail("too_many_requests", 429);

  // 제목에 들어가는 이름에서 줄바꿈을 지워 메일 머리글이 끼어드는 것을 막는다.
  const subjectName = name.replace(/[\r\n]+/g, " ");
  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || defaultFrom,
        to: [to],
        reply_to: email,
        subject: `[Portfolio] ${subjectName}`,
        text: `Name: ${subjectName}\nEmail: ${email}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
  } catch (error) {
    console.error("contact: mail request failed", error);
    return fail("send_failed", 502);
  }
  if (!response.ok) {
    console.error("contact: mail service answered", response.status, await response.text());
    return fail("send_failed", 502);
  }
  return Response.json({ ok: true });
}
