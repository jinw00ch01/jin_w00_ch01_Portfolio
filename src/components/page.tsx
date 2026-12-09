/** 페이지 본문 폭과 여백. 모든 페이지가 이 틀 안에 내용을 넣는다. */
export function PageBody({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div className={`mx-auto w-full px-5 pb-24 sm:px-10 ${wide ? "max-w-5xl" : "max-w-3xl"}`}>
      {children}
    </div>
  );
}

/** Notion 페이지 머리말: 큰 아이콘(이모지, 홈은 사이트 심볼), 제목, 한 줄 설명 */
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
    <header className="pt-12 pb-6 sm:pt-20">
      {icon && (
        <div className="mb-3 text-6xl leading-none sm:text-7xl" aria-hidden="true">
          {icon}
        </div>
      )}
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
      {description && <p className="mt-3 text-muted">{description}</p>}
    </header>
  );
}

export function SectionHeading({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="mt-10 mb-3 scroll-mt-16 border-b border-line pb-1.5 text-xl font-semibold">
      {children}
    </h2>
  );
}

/** 회색 배경의 강조 상자 */
export function Callout({ icon, children }: { icon: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3 rounded-md bg-callout p-4">
      <span className="text-xl leading-7" aria-hidden="true">
        {icon}
      </span>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
