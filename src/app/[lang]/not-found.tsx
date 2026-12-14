import Link from "next/link";
import { lang } from "next/root-params";
import { Icon, PageIcon } from "@/components/icon";
import { PageBody, PageHeader } from "@/components/page";
import { defaultLocale, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default async function NotFound() {
  const value = await lang();
  const locale = value && isLocale(value) ? value : defaultLocale;
  const dict = getDictionary(locale);

  return (
    <PageBody>
      <PageHeader icon={<PageIcon name="compass" />} title={dict.notFound.title} description={dict.notFound.description} />
      <Link href={`/${locale}`} className="group inline-flex items-center gap-1.5 text-accent hover:underline">
        {dict.notFound.home}
        <Icon name="arrowRight" className="transition-transform duration-200 group-hover:translate-x-0.5" />
      </Link>
    </PageBody>
  );
}
