import Image from "next/image";
import Link from "next/link";
import { Callout, PageBody, PageHeader, SectionHeading } from "@/components/page";
import { ProjectCard } from "@/components/project-card";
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

      <SectionHeading>{dict.home.sectors}</SectionHeading>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {sectors.map((id) => (
          <li key={id} className="rounded-lg bg-bg p-4 shadow-card">
            <p className="font-semibold">{dict.sectors[id].name}</p>
            <p className="mt-1 text-sm text-muted">{dict.sectors[id].description}</p>
          </li>
        ))}
      </ul>

      <SectionHeading>{dict.home.featured}</SectionHeading>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((project) => (
          <li key={project.slug}>
            <ProjectCard
              project={project}
              href={`/${locale}/projects/${project.slug}`}
              sectorName={dict.sectors[project.sector].name}
            />
          </li>
        ))}
      </ul>
      <p className="mt-4">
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
