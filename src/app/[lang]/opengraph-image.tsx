import { ImageResponse } from "next/og";
import { locales } from "@/i18n/config";
import { getProfile } from "@/lib/content";
import { getSiteUrl } from "@/lib/site";

/**
 * 링크를 공유할 때 미리보기에 뜨는 이미지 (1200×630).
 *
 * 이미지 안의 글자는 네 언어 모두 영어로 같다. 이미지를 그리는 엔진에 한·중·일 글꼴이
 * 들어 있지 않기 때문이다. 미리보기의 제목과 설명 글은 페이지 언어에 맞춰 따로 나간다.
 *
 * 이미지는 CSS 변수를 읽지 못하므로 globals.css 의 밝은 테마 토큰 값을 그대로 옮겨 적었다.
 * 토큰을 바꾸면 아래 colors 도 함께 바꾼다.
 */
const colors = {
  bg: "#ffffff",
  surface: "#f7f7f5",
  fg: "#37352f",
  muted: "rgba(55, 53, 47, 0.65)",
  line: "rgba(55, 53, 47, 0.16)",
  accent: "#2383e2",
};

export const alt = "jinw00ch01 portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** 기본 글꼴로 그릴 수 있는 글자(라틴 문자)만 있으면 그대로, 아니면 대체 문구를 쓴다. */
function latinOr(value: string | undefined, fallback: string): string {
  return value && /^[\x20-\x7E -ɏ‐-‧]+$/.test(value) ? value : fallback;
}

export default function OpenGraphImage() {
  const profile = getProfile("en");
  const name = latinOr(profile.name, profile.handle);
  const headline = latinOr(profile.headline, "Portfolio");
  const tagline = latinOr(profile.tagline, "");
  const host = getSiteUrl().replace(/^https?:\/\//, "");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: colors.surface,
          padding: 48,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            background: colors.bg,
            border: `1px solid ${colors.line}`,
            borderRadius: 24,
            padding: "56px 64px",
            color: colors.fg,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 30, color: colors.accent, fontWeight: 600 }}>
              Portfolio
            </div>
            <div style={{ display: "flex", fontSize: 92, fontWeight: 700, marginTop: 20, letterSpacing: -2 }}>
              {name}
            </div>
            <div style={{ display: "flex", fontSize: 44, marginTop: 12 }}>{headline}</div>
            {tagline && (
              <div style={{ display: "flex", fontSize: 30, color: colors.muted, marginTop: 28 }}>
                {tagline}
              </div>
            )}
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 26,
              color: colors.muted,
              borderTop: `1px solid ${colors.line}`,
              paddingTop: 28,
            }}
          >
            <div style={{ display: "flex" }}>{host}</div>
            <div style={{ display: "flex" }}>EN · KO · ZH · JA</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
