import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageBody, PageHeader, SectionHeading } from "@/components/page";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/server";
import { getProfile } from "@/lib/content";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const dict = getDictionary(await requireLocale(params));
  return { title: dict.contact.title, description: dict.contact.description };
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const locale = await requireLocale(params);
  const dict = getDictionary(locale);
  const { links } = getProfile(locale);

  return (
    <PageBody>
      <PageHeader icon="📬" title={dict.contact.title} description={dict.contact.description} />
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

      <SectionHeading>{dict.contact.direct}</SectionHeading>
      <ul className="space-y-1.5 text-sm">
        {links.email && (
          <li>
            <span aria-hidden="true">📧 </span>
            <a href={`mailto:${links.email}`} className="text-accent hover:underline">
              {links.email}
            </a>
          </li>
        )}
        {links.github && (
          <li>
            <span aria-hidden="true">🐙 </span>
            <a href={links.github} target="_blank" rel="noreferrer" className="text-accent hover:underline">
              {links.github.replace("https://", "")}
            </a>
          </li>
        )}
        {links.linkedin && (
          <li>
            <span aria-hidden="true">💼 </span>
            <a href={links.linkedin} target="_blank" rel="noreferrer" className="text-accent hover:underline">
              {links.linkedin.replace("https://", "")}
            </a>
          </li>
        )}
      </ul>
    </PageBody>
  );
}
