import Image from "next/image";
import Link from "next/link";
import { plainText } from "@/lib/rich-text";
import type { Project } from "@/lib/types";
import { sectorColors, Tag } from "./tag";

/**
 * 카드와 표에 쓰는 프로젝트 대표 그림. 그림이 없는 프로젝트는 분야 색 바탕에 아이콘이 나온다.
 * 부모가 크기를 정하고(relative), 그림은 그 칸을 채운다.
 * zoom 이면 부모(.lock-trigger)에 마우스를 올렸을 때 그림이 조금 다가온다.
 */
export function ProjectThumbnail({
  project,
  sizes,
  iconClass = "text-4xl",
  zoom = false,
}: {
  project: Project;
  /** next/image 의 sizes. 화면에서 그림이 차지하는 폭 */
  sizes: string;
  iconClass?: string;
  zoom?: boolean;
}) {
  if (project.thumbnail) {
    return (
      <Image
        src={project.thumbnail}
        alt=""
        fill
        sizes={sizes}
        className={`object-cover ${zoom ? "lock-zoom" : ""}`}
      />
    );
  }
  return (
    <span
      className={`absolute inset-0 flex items-center justify-center ${iconClass} ${zoom ? "lock-zoom" : ""}`}
      style={{ backgroundColor: `var(--tag-${sectorColors[project.sector]}-bg)` }}
      aria-hidden="true"
    >
      {project.icon ?? "📄"}
    </span>
  );
}

/**
 * 그림 위의 조준 표시. .lock-trigger 를 단 부모에 마우스를 올리거나 키보드로 고르면
 * 네 모서리 괄호가 그림 쪽으로 좁혀 들어온다(globals.css 의 .lock-on).
 */
export function LockOn({ small = false }: { small?: boolean }) {
  return <span className={`lock-on ${small ? "lock-on-sm" : ""}`} aria-hidden="true" />;
}

/**
 * 갤러리 보기의 카드 한 장.
 * detailed 면 요약을 줄이지 않고 다 보여 주고, 그 아래에 과제(task) 문단을 덧붙인다.
 */
export function ProjectCard({
  project,
  href,
  detailed = false,
}: {
  project: Project;
  href: string;
  detailed?: boolean;
}) {
  return (
    <Link href={href} className="card lock-trigger flex h-full flex-col overflow-hidden rounded-lg">
      <div className="relative aspect-video overflow-hidden border-b border-line bg-surface">
        <ProjectThumbnail
          project={project}
          sizes={
            detailed
              ? "(min-width: 768px) 480px, 100vw"
              : "(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
          }
          iconClass={detailed ? "text-6xl" : "text-4xl"}
          zoom
        />
        <LockOn small={!detailed} />
      </div>
      {detailed ? (
        <div className="flex flex-1 flex-col gap-2.5 p-5">
          <h3 className="font-display text-lg leading-snug font-semibold tracking-[-0.01em]">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed">{project.summary}</p>
          {project.task && (
            <p className="line-clamp-6 text-sm leading-relaxed text-muted">{plainText(project.task)}</p>
          )}
          <div className="mt-auto flex flex-wrap gap-1 pt-2">
            {project.hardSkills.slice(0, 5).map((skill) => (
              <Tag key={skill}>{skill}</Tag>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-1 flex-col gap-2 p-4">
          <h3 className="text-[0.9375rem] leading-snug font-semibold">{project.title}</h3>
          <p className="line-clamp-4 text-xs leading-relaxed text-muted">{project.summary}</p>
          <div className="mt-auto flex flex-wrap gap-1 pt-1.5">
            {project.hardSkills.slice(0, 3).map((skill) => (
              <Tag key={skill}>{skill}</Tag>
            ))}
          </div>
        </div>
      )}
    </Link>
  );
}
