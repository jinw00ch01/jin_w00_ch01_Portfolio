import Link from "next/link";
import { lang } from "next/root-params";
import { PageBody, PageHeader } from "@/components/page";
import { defaultLocale, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default async function NotFound() {
  const value = await lang();
  const locale = value && isLocale(value) ? value : defaultLocale;
  const dict = getDictionary(locale);

  return (
    <PageBody>
      <PageHeader icon="🧭" title={dict.notFound.title} description={dict.notFound.description} />
      <Link href={`/${locale}`} className="text-accent hover:underline">
        {dict.notFound.home} →
      </Link>
    </PageBody>
  );
}
