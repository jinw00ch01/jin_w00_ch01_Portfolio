import Link from "next/link";
import type { Project } from "@/lib/types";
import { sectorColors, Tag } from "./tag";

/** 갤러리 보기의 카드 한 장 */
export function ProjectCard({
  project,
  href,
  sectorName,
}: {
  project: Project;
  href: string;
  sectorName: string;
}) {
  return (
    <Link
      href={href}
      className="flex h-full flex-col overflow-hidden rounded-lg bg-bg shadow-card transition-colors hover:bg-hover"
    >
      <div
        className="flex h-24 items-center justify-center text-4xl"
        style={{ backgroundColor: `var(--tag-${sectorColors[project.sector]}-bg)` }}
        aria-hidden="true"
      >
        {project.icon ?? "📄"}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <h3 className="text-sm font-semibold leading-snug">{project.title}</h3>
        <p className="line-clamp-3 text-xs text-muted">{project.summary}</p>
        <div className="mt-auto flex flex-wrap gap-1 pt-1">
          <Tag color={sectorColors[project.sector]}>{sectorName}</Tag>
          {project.hardSkills.slice(0, 3).map((skill) => (
            <Tag key={skill}>{skill}</Tag>
          ))}
        </div>
      </div>
    </Link>
  );
}
