import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GitHubMark, Icon } from "@/components/icon";
import { ImageViewer } from "@/components/image-viewer";
import { CoverFigure, MediaGrid, VideoEmbed, VideoFile } from "@/components/media";
import { Callout, PageBody, PageHeader, SectionHeading } from "@/components/page";
import { ProjectKeys } from "@/components/project-keys";
import { RichText } from "@/components/rich-text";
import { sectorColors, Tag } from "@/components/tag";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/server";
import {
  formatPeriod,
  getProject,
  getSectorProjects,
  getProjectSlugs,
  hasStar,
  videoFile,
  youtubeId,
} from "@/lib/content";
import type { IconName } from "@/lib/icons";
import { sectorIcons } from "@/lib/sectors";
import { pageMetadata } from "@/lib/site";
import type { MediaSection } from "@/lib/types";

type Props = PageProps<"/[lang]/projects/[slug]">;

export function generateStaticParams() {
  return locales.flatMap((lang) => getProjectSlugs().map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await requireLocale(params);
  const project = getProject(locale, (await params).slug);
  if (!project) return {};
  return {
    title: project.title,
    ...pageMetadata({
      locale,
      path: `/projects/${project.slug}`,
      title: project.title,
      description: project.summary,
      siteName: getDictionary(locale).site.title,
      type: "article",
    }),
  };
}

/** 속성 한 줄. 이름 앞에는 Notion 처럼 속성 종류 아이콘을 단다. */
function Property({ icon, label, children }: { icon: IconName; label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1 py-1.5 sm:flex-row sm:gap-4">
      <dt className="flex w-36 shrink-0 items-center gap-2 self-start text-sm leading-6 text-muted">
        <Icon name={icon} className="text-base text-faint" />
        {label}
      </dt>
      <dd className="min-w-0 flex-1 text-sm leading-6">{children}</dd>
    </div>
  );
}

function TagList({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1">
      {items.map((item) => (
        <Tag key={item}>{item}</Tag>
      ))}
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5">
      {items.map((item) => (
        <li key={item}>
          <RichText text={item} />
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: Props) {
  const locale = await requireLocale(params);
  const project = getProject(locale, (await params).slug);
  if (!project) notFound();

  const dict = getDictionary(locale);
  const labels = dict.project;
  const period = formatPeriod(project, labels.ongoing);
  // 이전·다음은 같은 분야 안에서만 넘긴다. 왼쪽 메뉴와 목록이 분야별이기 때문이다.
  const all = getSectorProjects(locale, project.sector);
  const index = all.findIndex((item) => item.slug === project.slug);
  const previous = index > 0 ? all[index - 1] : undefined;
  const next = index < all.length - 1 ? all[index + 1] : undefined;
  const links = [
    { href: project.links.repo, label: labels.links.repo, kind: "repo" },
    { href: project.links.demo, label: labels.links.demo, kind: "demo" },
    { href: project.links.video, label: labels.links.video, kind: "video" },
  ].filter((link): link is { href: string; label: string; kind: string } => Boolean(link.href));
  const videoId = youtubeId(project.links.video);
  const videoSrc = videoFile(project.links.video);
  const videoTitle = `${labels.links.video}: ${project.title}`;
  const mediaIn = (section: MediaSection) =>
    (project.media ?? []).filter((item) => item.section === section);

  return (
    <PageBody>
      <ProjectKeys
        previous={previous && `/${locale}/projects/${previous.slug}`}
        next={next && `/${locale}/projects/${next.slug}`}
      />
      <ImageViewer labels={dict.viewer} />
      {/* Notion 의 위쪽 경로 표시: 분야 / 이 프로젝트 */}
      <nav aria-label={labels.breadcrumb} className="flex min-w-0 items-center gap-1 pt-5 text-sm text-muted">
        <Link
          href={`/${locale}/${project.sector}`}
          className="flex shrink-0 items-center gap-1.5 rounded-md px-1.5 py-0.5 transition-colors hover:bg-hover hover:text-fg"
        >
          <Icon name={sectorIcons[project.sector]} className="text-base" />
          {dict.sectors[project.sector].short}
        </Link>
        <span className="text-faint" aria-hidden="true">
          /
        </span>
        <span className="truncate px-1.5" aria-current="page">
          {project.title}
        </span>
      </nav>
      <PageHeader icon={project.icon ?? "📄"} title={project.title} description={project.summary} />

      {videoId && <VideoEmbed id={videoId} title={videoTitle} />}
      {videoSrc && <VideoFile src={videoSrc} poster={project.links.videoPoster} title={videoTitle} />}
      {mediaIn("cover").map((item) => (
        <CoverFigure key={item.id} item={item} />
      ))}

      <dl className="border-y border-line py-2">
        <Property icon="select" label={labels.properties.sector}>
          <Tag color={sectorColors[project.sector]}>{dict.sectors[project.sector].name}</Tag>
        </Property>
        {project.category && (
          <Property icon="text" label={labels.properties.category}>
            {project.category}
          </Property>
        )}
        {project.role && (
          <Property icon="person" label={labels.properties.role}>
            {project.role}
          </Property>
        )}
        {period && (
          <Property icon="calendar" label={labels.properties.period}>
            <span className="tabular-nums">{period}</span>
          </Property>
        )}
        {project.hardSkills.length > 0 && (
          <Property icon="list" label={labels.properties.hardSkills}>
            <TagList items={project.hardSkills} />
          </Property>
        )}
        {project.softSkills.length > 0 && (
          <Property icon="list" label={labels.properties.softSkills}>
            <TagList items={project.softSkills} />
          </Property>
        )}
        {project.competencies.length > 0 && (
          <Property icon="list" label={labels.properties.competencies}>
            <TagList items={project.competencies} />
          </Property>
        )}
        {links.length > 0 && (
          <Property icon="link" label={labels.properties.links}>
            <ul className="flex flex-col gap-0.5">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group -mx-1.5 inline-flex items-center gap-1.5 rounded-md px-1.5 text-accent transition-colors hover:bg-accent-soft"
                  >
                    {link.kind === "repo" ? (
                      <GitHubMark className="text-sm" />
                    ) : (
                      <Icon name={link.kind === "video" ? "play" : "globe"} className="text-sm" />
                    )}
                    {link.label}
                    <Icon
                      name="arrowUpRight"
                      className="text-sm opacity-60 transition-[translate,opacity] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </Property>
        )}
      </dl>

      {hasStar(project) ? (
        <>
          {project.situation && (
            <>
              <SectionHeading>{labels.sections.situation}</SectionHeading>
              <p>
                <RichText text={project.situation} />
              </p>
              <MediaGrid items={mediaIn("situation")} />
            </>
          )}
          {project.task && (
            <>
              <SectionHeading>{labels.sections.task}</SectionHeading>
              <p>
                <RichText text={project.task} />
              </p>
              <MediaGrid items={mediaIn("task")} />
            </>
          )}
          {project.actions.length > 0 && (
            <>
              <SectionHeading>{labels.sections.action}</SectionHeading>
              <Bullets items={project.actions} />
              <MediaGrid items={mediaIn("action")} />
            </>
          )}
          {project.results.length > 0 && (
            <>
              <SectionHeading>{labels.sections.result}</SectionHeading>
              <Bullets items={project.results} />
              <MediaGrid items={mediaIn("result")} />
            </>
          )}
          {project.competency && (
            <>
              <SectionHeading>{labels.sections.competency}</SectionHeading>
              <Callout icon="🌱">
                <p>
                  <RichText text={project.competency} />
                </p>
              </Callout>
            </>
          )}
        </>
      ) : (
        <div className="mt-8">
          <Callout icon="📝">
            <p>{labels.pending}</p>
          </Callout>
        </div>
      )}

      {/* 같은 분야의 이전·다음 프로젝트. ← → 키로도 넘길 수 있다(ProjectKeys). */}
      <nav className="mt-14 grid grid-cols-1 gap-3 border-t border-line pt-6 sm:grid-cols-2">
        {previous ? (
          <Link
            href={`/${locale}/projects/${previous.slug}`}
            aria-keyshortcuts="ArrowLeft"
            className="card group rounded-lg px-4 py-3.5"
          >
            <span className="flex items-center gap-2 text-xs text-muted">
              <span className="kbd" aria-hidden="true">
                <Icon name="arrowLeft" className="transition-transform duration-200 group-hover:-translate-x-0.5" />
              </span>
              {labels.previous}
            </span>
            <span className="mt-1.5 block text-sm leading-snug font-medium">{previous.title}</span>
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}
        {next && (
          <Link
            href={`/${locale}/projects/${next.slug}`}
            aria-keyshortcuts="ArrowRight"
            className="card group rounded-lg px-4 py-3.5 sm:text-right"
          >
            <span className="flex items-center gap-2 text-xs text-muted sm:justify-end">
              {labels.next}
              <span className="kbd" aria-hidden="true">
                <Icon name="arrowRight" className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </span>
            </span>
            <span className="mt-1.5 block text-sm leading-snug font-medium">{next.title}</span>
          </Link>
        )}
      </nav>
    </PageBody>
  );
}
