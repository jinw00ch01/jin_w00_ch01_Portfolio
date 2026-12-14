"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import type { IconName } from "@/lib/icons";
import type { Project } from "@/lib/types";
import { Icon } from "./icon";
import { ProjectCard, ProjectThumbnail } from "./project-card";
import { Tag } from "./tag";

type View = "gallery" | "table";

const views: { id: View; icon: IconName }[] = [
  { id: "gallery", icon: "gallery" },
  { id: "table", icon: "table" },
];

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
  /** 방문자가 보기를 바꾼 뒤면 새 보기가 떠오르며 나타난다. 처음 열 때는 움직이지 않는다. */
  animate: boolean;
};

/**
 * Notion 데이터베이스처럼 갤러리와 표를 오가는 분야별 프로젝트 목록.
 * 고른 보기 방식은 주소의 ?view= 에 남아서 링크로 공유할 수 있다.
 */
export function ProjectDatabase(props: ProjectDatabaseProps) {
  return (
    // 미리 만들어 두는 HTML 에는 갤러리를 담고, 브라우저에서 주소의 조건을 읽어 바꾼다.
    <Suspense
      fallback={<ProjectDatabaseView {...props} view="gallery" onChange={() => {}} animate={false} />}
    >
      <ProjectDatabaseFromUrl {...props} />
    </Suspense>
  );
}

function ProjectDatabaseFromUrl(props: ProjectDatabaseProps) {
  const searchParams = useSearchParams();
  const [animate, setAnimate] = useState(false);
  const view: View = searchParams.get("view") === "table" ? "table" : "gallery";

  function change(next: View) {
    if (next === view) return;
    setAnimate(true);
    const params = new URLSearchParams(searchParams);
    if (next === "gallery") params.delete("view");
    else params.set("view", next);
    const query = params.toString();
    window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
  }

  return <ProjectDatabaseView {...props} view={view} onChange={change} animate={animate} />;
}

/** 표 머리글. Notion 처럼 속성 종류 아이콘을 앞에 단다. */
function Column({ icon, label, className = "" }: { icon: IconName; label: string; className?: string }) {
  return (
    <th className={`px-2 py-2 font-normal ${className}`}>
      <span className="flex items-center gap-1.5">
        <Icon name={icon} className="text-sm text-faint" />
        {label}
      </span>
    </th>
  );
}

function ProjectDatabaseView({ projects, periods, basePath, labels, view, onChange, animate }: ViewProps) {
  const enter = animate ? "view-enter" : "";

  return (
    <div>
      <div className="flex justify-end border-b border-line pb-2.5">
        <div className="relative inline-grid grid-cols-2 rounded-lg bg-hover p-0.5">
          {/* 고른 칸 아래 깔리는 흰 바탕. 보기를 바꾸면 옆 칸으로 미끄러진다. */}
          <span
            aria-hidden="true"
            className={`absolute inset-y-0.5 left-0.5 w-[calc(50%-0.125rem)] rounded-md bg-raised shadow-card transition-transform duration-300 ease-glide ${
              view === "table" ? "translate-x-full" : "translate-x-0"
            }`}
          />
          {views.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={view === option.id}
              onClick={() => onChange(option.id)}
              className={`relative flex items-center justify-center gap-1.5 rounded-md px-3 py-1 text-sm transition-colors ${
                view === option.id ? "font-medium text-fg" : "text-muted hover:text-fg"
              }`}
            >
              <Icon name={option.icon} className="text-[0.9375rem]" />
              {labels[option.id]}
            </button>
          ))}
        </div>
      </div>

      {projects.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted">{labels.empty}</p>
      ) : view === "gallery" ? (
        <ul className={`grid grid-cols-1 gap-5 pt-5 md:grid-cols-2 ${enter}`}>
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} href={`${basePath}/${project.slug}`} detailed />
            </li>
          ))}
        </ul>
      ) : (
        <div className={`overflow-x-auto pt-2 ${enter}`}>
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs whitespace-nowrap text-muted">
                <Column icon="title" label={labels.columns.title} className="w-[40%]" />
                <Column icon="person" label={labels.columns.role} className="w-[18%]" />
                <Column icon="calendar" label={labels.columns.period} />
                <Column icon="list" label={labels.columns.stack} />
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.slug} className="border-b border-line align-top transition-colors hover:bg-hover">
                  <td className="px-2 py-2.5 font-medium">
                    {/* 작은 그림에는 괄호를 그리지 않고, 그림이 조금 다가오기만 한다. */}
                    <Link
                      href={`${basePath}/${project.slug}`}
                      className="lock-trigger group flex items-start gap-3 rounded-sm"
                    >
                      <span className="relative mt-0.5 block h-9 w-16 shrink-0 overflow-hidden rounded bg-surface shadow-card">
                        <ProjectThumbnail project={project} sizes="64px" iconClass="text-base" zoom />
                      </span>
                      <span className="underline-offset-2 group-hover:underline">{project.title}</span>
                    </Link>
                  </td>
                  <td className="px-2 py-2.5 text-muted">{project.role}</td>
                  <td className="px-2 py-2.5 whitespace-nowrap text-muted tabular-nums">{periods[project.slug]}</td>
                  <td className="px-2 py-2.5">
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
