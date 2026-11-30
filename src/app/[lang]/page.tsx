import Image from "next/image";
import Link from "next/link";
import { Callout, PageBody, PageHeader, SectionHeading } from "@/components/page";
import { ProjectCard } from "@/components/project-card";
import { sectorColors } from "@/components/tag";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/server";
import { getActiveSectors, getFeaturedProjects, getProfile } from "@/lib/content";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const locale = await requireLocale(params);
  const dict = getDictionary(locale);
  const profile = getProfile(locale);
  const featured = getFeaturedProjects(locale);
  const sectors = getActiveSectors();

  return (
    <PageBody wide>
      <PageHeader icon={profile.icon} title={profile.name} description={profile.headline} />

      <Callout icon="💡">
        <p className="font-medium">{profile.tagline}</p>
      </Callout>

      <SectionHeading>{dict.home.about}</SectionHeading>
      <div className="flex flex-col gap-5 sm:flex-row">
        <Image
          src={profile.avatar}
          alt={profile.name}
          width={112}
          height={112}
          className="h-28 w-28 shrink-0 rounded-lg shadow-card"
          priority
        />
        <ul className="list-disc space-y-1.5 pl-5">
          {profile.about.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>

      <SectionHeading>{dict.home.featured}</SectionHeading>
      {sectors.map((id) => {
        const items = featured.filter((project) => project.sector === id);
        if (items.length === 0) return null;
        return (
          <section key={id} className="mt-8 first-of-type:mt-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="flex items-center gap-2 text-lg font-semibold">
                <span
                  className="h-2.5 w-2.5 rounded-sm"
                  style={{ backgroundColor: `var(--tag-${sectorColors[id]}-fg)` }}
                  aria-hidden="true"
                />
                {dict.sectors[id].name}
              </h3>
              <Link
                href={`/${locale}/projects?sector=${id}`}
                className="text-sm text-accent hover:underline"
              >
                {dict.home.viewSector} →
              </Link>
            </div>
            <p className="mt-1 mb-3 text-sm text-muted">{dict.sectors[id].description}</p>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((project) => (
                <li key={project.slug}>
                  <ProjectCard
                    project={project}
                    href={`/${locale}/projects/${project.slug}`}
                    sectorName={dict.sectors[project.sector].name}
                  />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <p className="mt-6">
        <Link href={`/${locale}/projects`} className="text-sm text-accent hover:underline">
          {dict.home.viewAll} →
        </Link>
      </p>

      <SectionHeading>{dict.home.education}</SectionHeading>
      <ul className="list-disc space-y-1.5 pl-5">
        {profile.education.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </PageBody>
  );
}
