"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import type { Project } from "@/lib/types";
import { ProjectCard, ProjectThumbnail } from "./project-card";
import { Tag } from "./tag";

type View = "gallery" | "table";

type Labels = {
  gallery: string;
  table: string;
  empty: string;
  columns: { title: string; role: string; period: string; stack: string };
};

type ProjectDatabaseProps = {
  /** 한 분야의 프로젝트. 서버에서 걸러서 넘긴다. */
  projects: Project[];
  /** 프로젝트 slug 별 기간 문구. 서버에서 언어에 맞게 만들어 넘긴다. */
  periods: Record<string, string>;
  /** 프로젝트 상세 주소의 앞부분. "/en/projects" 형태 */
  basePath: string;
  labels: Labels;
};

type ViewProps = ProjectDatabaseProps & {
  view: View;
  onChange: (view: View) => void;
};

/**
 * Notion 데이터베이스처럼 갤러리와 표를 오가는 분야별 프로젝트 목록.
 * 고른 보기 방식은 주소의 ?view= 에 남아서 링크로 공유할 수 있다.
 */
export function ProjectDatabase(props: ProjectDatabaseProps) {
  return (
    // 미리 만들어 두는 HTML 에는 갤러리를 담고, 브라우저에서 주소의 조건을 읽어 바꾼다.
    <Suspense fallback={<ProjectDatabaseView {...props} view="gallery" onChange={() => {}} />}>
      <ProjectDatabaseFromUrl {...props} />
    </Suspense>
  );
}

function ProjectDatabaseFromUrl(props: ProjectDatabaseProps) {
  const searchParams = useSearchParams();
  const view: View = searchParams.get("view") === "table" ? "table" : "gallery";

  function change(next: View) {
    const params = new URLSearchParams(searchParams);
    if (next === "gallery") params.delete("view");
    else params.set("view", next);
    const query = params.toString();
    window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
  }

  return <ProjectDatabaseView {...props} view={view} onChange={change} />;
}

function ProjectDatabaseView({ projects, periods, basePath, labels, view, onChange }: ViewProps) {
  const tabClass = (selected: boolean) =>
    selected
      ? "rounded-md bg-active px-2.5 py-1 text-sm font-medium text-fg"
      : "rounded-md px-2.5 py-1 text-sm text-muted hover:bg-hover";

  return (
    <div>
      <div className="flex justify-end gap-1 border-b border-line pb-2">
        {(["gallery", "table"] as const).map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={view === option}
            onClick={() => onChange(option)}
            className={tabClass(view === option)}
          >
            {labels[option]}
          </button>
        ))}
      </div>

      {projects.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted">{labels.empty}</p>
      ) : view === "gallery" ? (
        <ul className="grid grid-cols-1 gap-5 pt-5 md:grid-cols-2">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} href={`${basePath}/${project.slug}`} detailed />
            </li>
          ))}
        </ul>
      ) : (
        <div className="overflow-x-auto pt-2">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs whitespace-nowrap text-muted">
                <th className="w-[40%] px-2 py-2 font-normal">{labels.columns.title}</th>
                <th className="w-[18%] px-2 py-2 font-normal">{labels.columns.role}</th>
                <th className="px-2 py-2 font-normal">{labels.columns.period}</th>
                <th className="px-2 py-2 font-normal">{labels.columns.stack}</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.slug} className="border-b border-line align-top hover:bg-hover">
                  <td className="px-2 py-2 font-medium">
                    <Link
                      href={`${basePath}/${project.slug}`}
                      className="flex items-start gap-2.5 hover:underline"
                    >
                      <span className="relative mt-0.5 block h-9 w-16 shrink-0 overflow-hidden rounded bg-surface shadow-card">
                        <ProjectThumbnail project={project} sizes="64px" iconClass="text-base" />
                      </span>
                      <span>{project.title}</span>
                    </Link>
                  </td>
                  <td className="px-2 py-2 text-muted">{project.role}</td>
                  <td className="px-2 py-2 whitespace-nowrap text-muted">{periods[project.slug]}</td>
                  <td className="px-2 py-2">
                    <div className="flex flex-wrap gap-1">
                      {project.hardSkills.slice(0, 4).map((skill) => (
                        <Tag key={skill}>{skill}</Tag>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
