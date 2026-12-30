import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Certifications } from "@/components/certifications";
import { PageIcon } from "@/components/icon";
import { PageBody, PageHeader } from "@/components/page";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/server";
import { getProfile } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/certifications">): Promise<Metadata> {
  const locale = await requireLocale(params);
  const dict = getDictionary(locale);
  return {
    title: dict.certifications.title,
    ...pageMetadata({
      locale,
      path: "/certifications",
      title: dict.certifications.title,
      description: dict.certifications.description,
      siteName: dict.site.title,
    }),
  };
}

/** 자격증과 어학 성적. 홈 맨 아래의 목록과 같은 내용이고, 왼쪽 메뉴의 자격증 항목이 여기로 온다. */
export default async function CertificationsPage({ params }: PageProps<"/[lang]/certifications">) {
  const locale = await requireLocale(params);
  const dict = getDictionary(locale);
  const { certifications } = getProfile(locale);
  if (certifications.length === 0) notFound();

  return (
    <PageBody>
      <PageHeader
        icon={<PageIcon name="certificate" />}
        title={dict.certifications.title}
        description={dict.certifications.description}
      />
      <div className="border-t border-line">
        <Certifications items={certifications} labels={dict.certifications} />
      </div>
    </PageBody>
  );
}
