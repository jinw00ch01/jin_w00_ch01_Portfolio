/**
 * 사이트 심볼. 아이디 jinw00ch01 의 첫 글자 j 이고, 점은 로봇 관절(조인트)처럼 강조색으로 찍었다.
 * 탭 아이콘(src/app/icon.svg)과 같은 모양이며, 모양을 바꾸면 두 곳을 함께 바꾼다.
 * 색은 토큰을 따르므로 사이트 테마에 맞춰 바뀐다. 크기는 글자 크기(1em)를 따른다.
 */
export function SiteSymbol({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`h-[1em] w-[1em] ${className}`} aria-hidden="true">
      <rect className="fill-fg" width="32" height="32" rx="7" />
      <path
        className="stroke-bg"
        d="M22 14v6a6 6 0 0 1-12 0"
        fill="none"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle className="fill-accent" cx="22" cy="7.2" r="3.2" />
    </svg>
  );
}
