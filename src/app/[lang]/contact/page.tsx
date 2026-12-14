import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { CopyButton } from "@/components/copy-button";
import { GitHubMark, Icon, PageIcon } from "@/components/icon";
import { Callout, PageBody, PageHeader, SectionHeading } from "@/components/page";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/server";
import { getProfile } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const locale = await requireLocale(params);
  const dict = getDictionary(locale);
  return {
    title: dict.contact.title,
    ...pageMetadata({
      locale,
      path: "/contact",
      title: dict.contact.title,
      description: dict.contact.description,
      siteName: dict.site.title,
    }),
  };
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const locale = await requireLocale(params);
  const dict = getDictionary(locale);
  const { links } = getProfile(locale);
  // 메일 전송에 필요한 환경 변수가 없으면 양식 대신 안내를 보여 준다. 빌드할 때 정해진다.
  const formReady = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL);

  return (
    <PageBody>
      <PageHeader icon={<PageIcon name="mail" />} title={dict.contact.title} description={dict.contact.description} />
      {formReady ? (
        <ContactForm
          labels={{
            name: dict.contact.name,
            email: dict.contact.email,
            message: dict.contact.message,
            send: dict.contact.send,
            sending: dict.contact.sending,
            success: dict.contact.success,
            error: dict.contact.error,
            unavailable: dict.contact.unavailable,
          }}
        />
      ) : (
        <Callout icon="✉️">
          <p>{dict.contact.unavailable}</p>
        </Callout>
      )}

      <SectionHeading>{dict.contact.direct}</SectionHeading>
      <ul className="flex flex-col gap-1 text-sm">
        {links.email && (
          <li className="flex min-h-8 flex-wrap items-center gap-x-2.5 gap-y-1">
            <Icon name="mail" className="text-base text-faint" />
            <a href={`mailto:${links.email}`} className="text-accent underline-offset-2 hover:underline">
              {links.email}
            </a>
            <CopyButton value={links.email} labels={{ copy: dict.contact.copy, copied: dict.contact.copied }} />
          </li>
        )}
        {links.github && (
          <li className="flex min-h-8 items-center gap-2.5">
            <GitHubMark className="text-base text-faint" />
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              className="text-accent underline-offset-2 hover:underline"
            >
              {links.github.replace("https://", "")}
            </a>
          </li>
        )}
        {links.linkedin && (
          <li className="flex min-h-8 items-center gap-2.5">
            <Icon name="briefcase" className="text-base text-faint" />
            <a
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-accent underline-offset-2 hover:underline"
            >
              {links.linkedin.replace("https://", "")}
            </a>
          </li>
        )}
      </ul>
    </PageBody>
  );
}
