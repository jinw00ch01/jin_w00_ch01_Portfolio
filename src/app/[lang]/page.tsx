import Image from "next/image";
import Link from "next/link";
import { Certifications } from "@/components/certifications";
import { Icon } from "@/components/icon";
import { Callout, PageBody, PageHeader, SectionHeading } from "@/components/page";
import { ProjectCard } from "@/components/project-card";
import { SiteSymbol } from "@/components/site-symbol";
import { sectorColors } from "@/components/tag";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/server";
import { getActiveSectors, getFeaturedProjects, getProfile } from "@/lib/content";
import { sectorIcons } from "@/lib/sectors";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const locale = await requireLocale(params);
  const dict = getDictionary(locale);
  const profile = getProfile(locale);
  const featured = getFeaturedProjects(locale);
  const sectors = getActiveSectors();

  return (
    <PageBody wide>
      <PageHeader icon={<SiteSymbol className="block" />} title={profile.name} description={profile.headline} />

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
          className="h-28 w-28 shrink-0 rounded-xl shadow-card"
          priority
        />
        <ul className="list-disc space-y-2 pl-5 leading-relaxed marker:text-faint">
          {profile.about.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>

      <SectionHeading id="projects">{dict.home.featured}</SectionHeading>
      {sectors.map((id) => {
        const items = featured.filter((project) => project.sector === id);
        if (items.length === 0) return null;
        return (
          <section key={id} className="mt-10 first-of-type:mt-5">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold tracking-[-0.01em]">
                {/* 분야 아이콘은 그 분야의 태그 색으로 칠한다. */}
                <span className="flex" style={{ color: `var(--tag-${sectorColors[id]}-fg)` }}>
                  <Icon name={sectorIcons[id]} className="text-xl" />
                </span>
                {dict.sectors[id].name}
              </h3>
              <Link
                href={`/${locale}/${id}`}
                className="group -mr-1.5 inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-sm text-accent transition-colors hover:bg-accent-soft"
              >
                {dict.home.viewSector}
                <Icon name="chevronRight" className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
            <p className="mt-1 mb-4 text-sm text-muted">{dict.sectors[id].description}</p>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((project) => (
                <li key={project.slug}>
                  <ProjectCard
                    project={project}
                    href={`/${locale}/projects/${project.slug}`}
                  />
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <SectionHeading>{dict.home.education}</SectionHeading>
      <ul className="list-disc space-y-2 pl-5 leading-relaxed marker:text-faint">
        {profile.education.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>

      {profile.certifications.length > 0 && (
        <>
          <SectionHeading id="certifications">{dict.home.certifications}</SectionHeading>
          <p className="mb-1.5 text-sm text-muted">{dict.certificate.hint}</p>
          <Certifications
            items={profile.certifications}
            labels={{
              image: dict.certificate.image,
              note: dict.certificate.note,
              original: dict.certificate.original,
              close: dict.certificate.close,
            }}
          />
        </>
      )}
    </PageBody>
  );
}
