import type { Metadata } from "next";
import { PageIcon } from "@/components/icon";
import { PageBody, PageHeader } from "@/components/page";
import { Tag } from "@/components/tag";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/server";
import { getProfile } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/skills">): Promise<Metadata> {
  const locale = await requireLocale(params);
  const dict = getDictionary(locale);
  return {
    title: dict.skills.title,
    ...pageMetadata({
      locale,
      path: "/skills",
      title: dict.skills.title,
      description: dict.skills.description,
      siteName: dict.site.title,
    }),
  };
}

export default async function SkillsPage({ params }: PageProps<"/[lang]/skills">) {
  const locale = await requireLocale(params);
  const dict = getDictionary(locale);
  const profile = getProfile(locale);

  return (
    <PageBody>
      <PageHeader icon={<PageIcon name="layers" />} title={dict.skills.title} description={dict.skills.description} />
      <dl className="border-t border-line">
        {profile.skills.map((group) => (
          <div key={group.id} className="flex flex-col gap-2 border-b border-line py-3 sm:flex-row sm:gap-4">
            <dt className="w-48 shrink-0 text-sm font-medium">
              {group.icon && (
                <span className="mr-1.5" aria-hidden="true">
                  {group.icon}
                </span>
              )}
              {group.title}
            </dt>
            <dd className="flex min-w-0 flex-1 flex-wrap gap-1">
              {group.items.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </PageBody>
  );
}
