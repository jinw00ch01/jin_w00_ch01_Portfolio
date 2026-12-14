import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageIcon } from "@/components/icon";
import { PageBody, PageHeader } from "@/components/page";
import { ProjectDatabase } from "@/components/project-database";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/server";
import { formatPeriod, getActiveSectors, getSectorProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
import { sectorIcons } from "@/lib/sectors";
import type { SectorId } from "@/lib/types";

type Props = PageProps<"/[lang]/[sector]">;

export function generateStaticParams() {
  return locales.flatMap((lang) => getActiveSectors().map((sector) => ({ lang, sector })));
}

/** 주소의 [sector] 값을 프로젝트가 있는 분야로 좁힌다. 아니면 undefined */
async function findSector(params: Props["params"]): Promise<SectorId | undefined> {
  const { sector } = await params;
  return getActiveSectors().find((id) => id === sector);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await requireLocale(params);
  const sector = await findSector(params);
  if (!sector) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.sectors[sector].name,
    ...pageMetadata({
      locale,
      path: `/${sector}`,
      title: dict.sectors[sector].name,
      description: dict.sectors[sector].description,
      siteName: dict.site.title,
    }),
  };
}

/** 분야 한 곳의 프로젝트 목록. 왼쪽 메뉴의 분야 항목이 여기로 온다. */
export default async function SectorPage({ params }: Props) {
  const locale = await requireLocale(params);
  const sector = await findSector(params);
  if (!sector) notFound();

  const dict = getDictionary(locale);
  const projects = getSectorProjects(locale, sector);
  const periods = Object.fromEntries(
    projects.map((project) => [project.slug, formatPeriod(project, dict.project.ongoing)]),
  );

  return (
    <PageBody wide>
      <PageHeader
        icon={<PageIcon name={sectorIcons[sector]} />}
        title={dict.sectors[sector].name}
        description={dict.sectors[sector].description}
      />
      <ProjectDatabase
        projects={projects}
        periods={periods}
        basePath={`/${locale}/projects`}
        labels={{
          gallery: dict.projects.gallery,
          table: dict.projects.table,
          empty: dict.projects.empty,
          columns: dict.projects.columns,
        }}
      />
    </PageBody>
  );
}
