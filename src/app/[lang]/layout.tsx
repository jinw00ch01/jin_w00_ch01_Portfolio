import type { Metadata } from "next";
import { Sidebar, type NavItem } from "@/components/sidebar";
import { ThemeKeeper } from "@/components/theme-keeper";
import { htmlLang, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { requireLocale } from "@/i18n/server";
import { getProfile } from "@/lib/content";
import { getSiteUrl, pageMetadata } from "@/lib/site";
import { themeScript } from "@/lib/theme";
import "../globals.css";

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
  return {
    metadataBase: new URL(getSiteUrl()),
    title: { default: dict.site.title, template: `%s | ${dict.site.title}` },
    // 홈의 값이다. 하위 페이지는 각자 pageMetadata 로 자기 주소와 문구를 다시 채운다.
    ...pageMetadata({
      locale,
      title: dict.site.title,
      description: dict.site.description,
      siteName: dict.site.title,
      type: "profile",
    }),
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
    // data-theme 은 React 가 아니라 themeScript, ThemeKeeper, 테마 전환 버튼이 정한다.
    <html lang={htmlLang[locale]} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeKeeper />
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
