"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { sectorIds, type Project, type SectorId } from "@/lib/types";
import { ProjectCard } from "./project-card";
import { sectorColors, Tag } from "./tag";

type View = "gallery" | "table";
type SectorFilter = SectorId | "all";

type Labels = {
  gallery: string;
  table: string;
  all: string;
  empty: string;
  columns: { title: string; sector: string; role: string; period: string; stack: string };
};

type ProjectDatabaseProps = {
  projects: Project[];
  /** 프로젝트 slug 별 기간 문구. 서버에서 언어에 맞게 만들어 넘긴다. */
  periods: Record<string, string>;
  sectors: { id: SectorId; name: string }[];
  basePath: string;
  labels: Labels;
};

type ViewProps = ProjectDatabaseProps & {
  sector: SectorFilter;
  view: View;
  onChange: (next: { sector: SectorFilter; view: View }) => void;
};

/**
 * Notion 데이터베이스처럼 분야로 거르고 갤러리와 표를 오가는 프로젝트 목록.
 * 고른 분야와 보기 방식은 주소의 ?sector= 와 ?view= 에 남아서 링크로 공유할 수 있다.
 */
export function ProjectDatabase(props: ProjectDatabaseProps) {
  return (
    // 미리 만들어 두는 HTML 에는 전체 목록을 담고, 브라우저에서 주소의 조건을 읽어 바꾼다.
    <Suspense
      fallback={<ProjectDatabaseView {...props} sector="all" view="gallery" onChange={() => {}} />}
    >
      <ProjectDatabaseFromUrl {...props} />
    </Suspense>
  );
}

function ProjectDatabaseFromUrl(props: ProjectDatabaseProps) {
  const searchParams = useSearchParams();
  const sectorParam = searchParams.get("sector");
  const sector: SectorFilter = sectorIds.find((id) => id === sectorParam) ?? "all";
  const view: View = searchParams.get("view") === "table" ? "table" : "gallery";

  function change(next: { sector: SectorFilter; view: View }) {
    const params = new URLSearchParams(searchParams);
    if (next.sector === "all") params.delete("sector");
    else params.set("sector", next.sector);
    if (next.view === "gallery") params.delete("view");
    else params.set("view", next.view);
    const query = params.toString();
    window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
  }

  return <ProjectDatabaseView {...props} sector={sector} view={view} onChange={change} />;
}

function ProjectDatabaseView({
  projects,
  periods,
  sectors,
  basePath,
  labels,
  sector,
  view,
  onChange,
}: ViewProps) {
  const sectorName = (id: SectorId) => sectors.find((item) => item.id === id)?.name ?? id;
  const visible = sector === "all" ? projects : projects.filter((item) => item.sector === sector);
  const filters: { id: SectorFilter; name: string }[] = [{ id: "all", name: labels.all }, ...sectors];

  const tabClass = (selected: boolean) =>
    selected
      ? "rounded-md bg-active px-2.5 py-1 text-sm font-medium text-fg"
      : "rounded-md px-2.5 py-1 text-sm text-muted hover:bg-hover";

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2">
        <div className="flex flex-wrap gap-1">
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              aria-pressed={sector === filter.id}
              onClick={() => onChange({ sector: filter.id, view })}
              className={tabClass(sector === filter.id)}
            >
              {filter.name}
            </button>
          ))}
        </div>
        <div className="flex gap-1">
          {(["gallery", "table"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={view === option}
              onClick={() => onChange({ sector, view: option })}
              className={tabClass(view === option)}
            >
              {labels[option]}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted">{labels.empty}</p>
      ) : view === "gallery" ? (
        <ul className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <li key={project.slug}>
              <ProjectCard
                project={project}
                href={`${basePath}/${project.slug}`}
                sectorName={sectorName(project.sector)}
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className="overflow-x-auto pt-2">
          <table className="w-full min-w-[820px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs whitespace-nowrap text-muted">
                <th className="w-[34%] px-2 py-2 font-normal">{labels.columns.title}</th>
                <th className="px-2 py-2 font-normal">{labels.columns.sector}</th>
                <th className="w-[18%] px-2 py-2 font-normal">{labels.columns.role}</th>
                <th className="px-2 py-2 font-normal">{labels.columns.period}</th>
                <th className="px-2 py-2 font-normal">{labels.columns.stack}</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((project) => (
                <tr key={project.slug} className="border-b border-line align-top hover:bg-hover">
                  <td className="px-2 py-2 font-medium">
                    <Link href={`${basePath}/${project.slug}`} className="flex gap-1.5 hover:underline">
                      <span aria-hidden="true">{project.icon ?? "📄"}</span>
                      <span>{project.title}</span>
                    </Link>
                  </td>
                  <td className="px-2 py-2 whitespace-nowrap">
                    <Tag color={sectorColors[project.sector]}>{sectorName(project.sector)}</Tag>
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
