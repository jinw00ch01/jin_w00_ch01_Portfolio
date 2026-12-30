import Image from "next/image";
import { LockOn } from "@/components/project-card";
import { RichText } from "@/components/rich-text";
import { plainText } from "@/lib/rich-text";
import type { ProjectMedia } from "@/lib/types";

/** 상세 페이지 맨 위에 넣는 YouTube 영상. 쿠키를 쓰지 않는 주소로 불러온다. */
export function VideoEmbed({ id, title }: { id: string; title: string }) {
  return (
    <div className="mb-8 overflow-hidden rounded-lg bg-surface shadow-card">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title={title}
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="block aspect-video w-full border-0"
      />
    </div>
  );
}

/** 상세 페이지 맨 위에 넣는 mp4 영상. 소리가 있으므로 저절로 재생하지 않는다. */
export function VideoFile({ src, poster, title }: { src: string; poster?: string; title: string }) {
  return (
    <div className="mb-8 overflow-hidden rounded-lg bg-surface shadow-card">
      <video
        poster={poster}
        aria-label={title}
        controls
        playsInline
        preload="metadata"
        className="block aspect-video w-full bg-surface"
      >
        <source src={src} type="video/mp4" />
        <a href={src}>{title}</a>
      </video>
    </div>
  );
}

type Placement = "wide" | "half" | "alone";

const placementClass: Record<Placement, string | undefined> = {
  wide: "sm:col-span-2",
  half: undefined,
  // 짝이 없는 좁은 그림은 한 줄을 차지하되 가운데에 반 폭으로 놓는다.
  alone: "sm:col-span-2 sm:mx-auto sm:w-1/2",
};

/** 넓은 화면의 두 칸짜리 줄에서 각 그림이 놓일 자리를 정한다. */
function place(items: ProjectMedia[]): Placement[] {
  const placements: Placement[] = [];
  let column = 0;
  items.forEach((item, index) => {
    if (item.wide) {
      placements.push("wide");
      column = 0;
      return;
    }
    const next = items[index + 1];
    if (column === 0 && (!next || next.wide)) {
      placements.push("alone");
      return;
    }
    placements.push("half");
    column = column === 0 ? 1 : 0;
  });
  return placements;
}

function Figure({ item, placement, eager }: { item: ProjectMedia; placement: Placement; eager?: boolean }) {
  const wide = placement === "wide";
  // 대체 텍스트에는 링크를 걸 수 없으므로 보이는 글만 넣는다.
  const label = plainText(item.caption);
  return (
    <figure className={placementClass[placement]}>
      {item.type === "clip" ? (
        <video
          width={item.width}
          height={item.height}
          poster={item.poster}
          aria-label={label}
          autoPlay
          loop
          muted
          playsInline
          controls
          preload="metadata"
          className="block h-auto w-full rounded-md bg-surface shadow-card"
        >
          <source src={item.src} type="video/mp4" />
        </video>
      ) : (
        // 누르면 그림 보기 창(ImageViewer)이 열린다. 스크립트가 없으면 원본 그림이 새 탭에서 열린다.
        <a
          href={item.src}
          target="_blank"
          rel="noreferrer"
          data-viewer=""
          data-caption={label}
          data-width={item.width}
          data-height={item.height}
          className="lock-trigger relative block cursor-zoom-in overflow-hidden rounded-md bg-surface shadow-card"
        >
          <Image
            src={item.src}
            alt={label}
            width={item.width}
            height={item.height}
            sizes={wide ? "(min-width: 768px) 688px, 100vw" : "(min-width: 640px) 336px, 100vw"}
            loading={eager ? "eager" : "lazy"}
            className="lock-zoom block h-auto w-full"
          />
          <LockOn small />
        </a>
      )}
      <figcaption className="mt-2 text-center text-xs leading-5 text-muted">
        <RichText text={item.caption} />
      </figcaption>
    </figure>
  );
}

/** 상세 페이지 맨 위, 제목과 속성 표 사이에 놓는 대표 화면. 첫 화면에 보이므로 바로 불러온다. */
export function CoverFigure({ item }: { item: ProjectMedia }) {
  return (
    <div className="mb-8">
      <Figure item={item} placement="wide" eager />
    </div>
  );
}

/** 본문 한 구역 아래에 놓는 그림 묶음. 넓은 화면에서는 두 장씩 나란히 놓인다. */
export function MediaGrid({ items }: { items: ProjectMedia[] }) {
  if (items.length === 0) return null;
  const placements = place(items);
  return (
    <div className="mt-5 grid grid-cols-1 items-start gap-x-4 gap-y-6 sm:grid-cols-2">
      {items.map((item, index) => (
        <Figure key={item.id} item={item} placement={placements[index]} />
      ))}
    </div>
  );
}
