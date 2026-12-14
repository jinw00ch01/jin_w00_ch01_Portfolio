import { icons, type IconName, type IconShape } from "@/lib/icons";

/**
 * 선 아이콘 하나. 모양은 src/lib/icons.ts 에 있다.
 * 색은 글자색(currentColor), 크기는 글자 크기(1em)를 따른다. 장식이므로 화면 낭독기에는 숨긴다.
 */
export function Icon({
  name,
  className = "",
  strokeWidth = 1.75,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}) {
  const shape: IconShape = icons[name];
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-[1em] w-[1em] shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={shape.d} />
      {shape.joints?.map(([cx, cy, r]) => (
        <circle key={`${cx},${cy}`} className="icon-joint" cx={cx} cy={cy} r={r} fill="currentColor" stroke="none" />
      ))}
    </svg>
  );
}

/**
 * 페이지 머리말의 큰 아이콘. 사이트 심볼(SiteSymbol)과 같은 짙은 타일에 선 아이콘을 얹고,
 * 관절 점을 강조색으로 켠다. 크기는 글자 크기(1em)를 따른다.
 */
export function PageIcon({ name }: { name: IconName }) {
  return (
    <span className="page-icon flex h-[1em] w-[1em] items-center justify-center rounded-[22%] bg-fg text-bg">
      <Icon name={name} strokeWidth={2.1} className="h-[0.6em] w-[0.6em]" />
    </span>
  );
}

/** GitHub 표시. GitHub 프로필과 리포지토리 링크에만 쓴다. */
export function GitHubMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-[1em] w-[1em] shrink-0 ${className}`} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.1c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

/** 기다리는 동안 도는 고리 */
export function Spinner({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-[1em] w-[1em] shrink-0 animate-spin ${className}`} fill="none" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2.5" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
