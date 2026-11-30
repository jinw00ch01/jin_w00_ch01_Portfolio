import type { Metadata } from "next";
import { PageBody, PageHeader } from "@/components/page";
import { ProjectDatabase } from "@/components/project-database";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/server";
import { formatPeriod, getActiveSectors, getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const locale = await requireLocale(params);
  const dict = getDictionary(locale);
  return {
    title: dict.projects.title,
    ...pageMetadata({
      locale,
      path: "/projects",
      title: dict.projects.title,
      description: dict.projects.description,
      siteName: dict.site.title,
    }),
  };
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const locale = await requireLocale(params);
  const dict = getDictionary(locale);
  const projects = getProjects(locale);
  const periods = Object.fromEntries(
    projects.map((project) => [project.slug, formatPeriod(project, dict.project.ongoing)]),
  );

  return (
    <PageBody wide>
      <PageHeader icon="🗂️" title={dict.projects.title} description={dict.projects.description} />
      <ProjectDatabase
        projects={projects}
        periods={periods}
        sectors={getActiveSectors().map((id) => ({ id, name: dict.sectors[id].name }))}
        basePath={`/${locale}/projects`}
        labels={{
          gallery: dict.projects.gallery,
          table: dict.projects.table,
          all: dict.projects.all,
          empty: dict.projects.empty,
          columns: dict.projects.columns,
        }}
      />
    </PageBody>
  );
}
