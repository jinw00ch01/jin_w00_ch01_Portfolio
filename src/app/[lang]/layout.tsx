import type { Metadata } from "next";
import { Sidebar, type NavItem } from "@/components/sidebar";
import { htmlLang, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/server";
import { getProfile } from "@/lib/content";
import "../globals.css";

/** 저장된 테마가 있으면 그것을, 없으면 기기 설정을 첫 화면이 그려지기 전에 적용한다. */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const locale = await requireLocale(params);
  const dict = getDictionary(locale);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  return {
    metadataBase: siteUrl ? new URL(siteUrl) : undefined,
    title: { default: dict.site.title, template: `%s | ${dict.site.title}` },
    description: dict.site.description,
    alternates: {
      languages: Object.fromEntries(locales.map((lang) => [htmlLang[lang], `/${lang}`])),
    },
    openGraph: {
      title: dict.site.title,
      description: dict.site.description,
      type: "website",
      locale: htmlLang[locale],
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const locale = await requireLocale(params);
  const dict = getDictionary(locale);
  const profile = getProfile(locale);

  const items: NavItem[] = [
    { href: `/${locale}`, icon: "🏠", label: dict.nav.home },
    { href: `/${locale}/projects`, icon: "🗂️", label: dict.nav.projects },
    { href: `/${locale}/skills`, icon: "🛠️", label: dict.nav.skills },
    { href: `/${locale}/contact`, icon: "📬", label: dict.nav.contact },
  ];

  return (
    <html lang={htmlLang[locale]} data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen antialiased">
        <div className="md:flex">
          <Sidebar
            locale={locale}
            title={dict.site.title}
            icon={profile.icon ?? "📁"}
            items={items}
            labels={{
              pages: dict.nav.pages,
              language: dict.nav.language,
              theme: dict.nav.theme,
              openMenu: dict.nav.openMenu,
              closeMenu: dict.nav.closeMenu,
            }}
          />
          <main className="min-w-0 flex-1">{children}</main>
        </div>
      </body>
    </html>
  );
}
