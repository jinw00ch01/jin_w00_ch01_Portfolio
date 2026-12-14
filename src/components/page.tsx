import { ViewTransition } from "react";

/**
 * 페이지 본문 폭과 여백. 모든 페이지가 이 틀 안에 내용을 넣는다.
 * 페이지를 옮길 때 옛 본문은 옅어지고 새 본문은 살짝 떠오른다(globals.css 의 page-in, page-out).
 * 레이아웃이 아니라 페이지 안에 있어야 페이지마다 나가고 들어오는 것으로 잡힌다.
 */
export function PageBody({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div className={`mx-auto w-full px-5 pb-24 sm:px-10 ${wide ? "max-w-5xl" : "max-w-3xl"}`}>
        {children}
      </div>
    </ViewTransition>
  );
}

/**
 * Notion 페이지 머리말: 큰 아이콘, 제목, 한 줄 설명.
 * 아이콘은 프로젝트 페이지면 이모지, 홈은 사이트 심볼, 나머지 페이지는 PageIcon 타일이다.
 */
export function PageHeader({
  icon,
  title,
  description,
}: {
  icon?: React.ReactNode;
  title: string;
  description?: string;
}) {
  return (
    <header className="pt-10 pb-7 sm:pt-16">
      {icon && (
        <div className="mb-4 text-6xl leading-none sm:text-7xl" aria-hidden="true">
          {icon}
        </div>
      )}
      <h1 className="font-display text-3xl leading-tight font-bold tracking-[-0.02em] text-balance sm:text-4xl">
        {title}
      </h1>
      {description && <p className="mt-3 leading-relaxed text-muted">{description}</p>}
    </header>
  );
}

export function SectionHeading({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2
      id={id}
      className="mt-12 mb-4 scroll-mt-16 border-b border-line pb-2 font-display text-2xl leading-snug font-semibold tracking-[-0.01em]"
    >
      {children}
    </h2>
  );
}

/** 회색 배경의 강조 상자 */
export function Callout({ icon, children }: { icon: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3 rounded-lg bg-callout px-4 py-3.5">
      <span className="text-xl leading-7" aria-hidden="true">
        {icon}
      </span>
      <div className="min-w-0 flex-1 leading-7">{children}</div>
    </div>
  );
}
