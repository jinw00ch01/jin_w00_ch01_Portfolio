import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MediaGrid, VideoEmbed, VideoFile } from "@/components/media";
import { Callout, PageBody, PageHeader, SectionHeading } from "@/components/page";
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

function Property({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1 py-1.5 sm:flex-row sm:gap-4">
      <dt className="w-32 shrink-0 text-sm text-muted">{label}</dt>
      <dd className="min-w-0 flex-1 text-sm">{children}</dd>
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
    { href: project.links.repo, label: labels.links.repo },
    { href: project.links.demo, label: labels.links.demo },
    { href: project.links.video, label: labels.links.video },
  ].filter((link): link is { href: string; label: string } => Boolean(link.href));
  const videoId = youtubeId(project.links.video);
  const videoSrc = videoFile(project.links.video);
  const videoTitle = `${labels.links.video}: ${project.title}`;
  const mediaIn = (section: MediaSection) =>
    (project.media ?? []).filter((item) => item.section === section);

  return (
    <PageBody>
      <nav className="pt-6 text-sm text-muted">
        <Link href={`/${locale}/${project.sector}`} className="rounded px-1 hover:bg-hover">
          ← {dict.sectors[project.sector].name}
        </Link>
      </nav>
      <PageHeader icon={project.icon ?? "📄"} title={project.title} description={project.summary} />

      {videoId && <VideoEmbed id={videoId} title={videoTitle} />}
      {videoSrc && <VideoFile src={videoSrc} poster={project.links.videoPoster} title={videoTitle} />}

      <dl className="border-y border-line py-2">
        <Property label={labels.properties.sector}>
          <Tag color={sectorColors[project.sector]}>{dict.sectors[project.sector].name}</Tag>
        </Property>
        {project.category && <Property label={labels.properties.category}>{project.category}</Property>}
        {project.role && <Property label={labels.properties.role}>{project.role}</Property>}
        {period && <Property label={labels.properties.period}>{period}</Property>}
        {project.hardSkills.length > 0 && (
          <Property label={labels.properties.hardSkills}>
            <TagList items={project.hardSkills} />
          </Property>
        )}
        {project.softSkills.length > 0 && (
          <Property label={labels.properties.softSkills}>
            <TagList items={project.softSkills} />
          </Property>
        )}
        {project.competencies.length > 0 && (
          <Property label={labels.properties.competencies}>
            <TagList items={project.competencies} />
          </Property>
        )}
        {links.length > 0 && (
          <Property label={labels.properties.links}>
            <ul className="flex flex-col gap-1">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-accent hover:underline"
                  >
                    {link.label} ↗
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

      <nav className="mt-14 grid grid-cols-1 gap-3 border-t border-line pt-6 sm:grid-cols-2">
        {previous ? (
          <Link
            href={`/${locale}/projects/${previous.slug}`}
            className="rounded-lg p-3 shadow-card hover:bg-hover"
          >
            <span className="block text-xs text-muted">← {labels.previous}</span>
            <span className="mt-1 block text-sm font-medium">{previous.title}</span>
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}
        {next && (
          <Link
            href={`/${locale}/projects/${next.slug}`}
            className="rounded-lg p-3 shadow-card hover:bg-hover sm:text-right"
          >
            <span className="block text-xs text-muted">{labels.next} →</span>
            <span className="mt-1 block text-sm font-medium">{next.title}</span>
          </Link>
        )}
      </nav>
    </PageBody>
  );
}
