import type { Metadata } from "next";
import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { fontVariables } from "@/app/fonts";
import { SiteFrame } from "@/components/layout/SiteFrame";
import { site } from "@/config/site";
import { locales, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ lang: locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const value = await lang();
  if (!isLocale(value)) return {};
  const dict = getDictionary(value);
  return {
    metadataBase: new URL(site.url),
    title: {
      default: dict.meta.title,
      template: `%s · ${site.name}`,
    },
    description: dict.meta.description,
    openGraph: {
      type: "website",
      locale: value === "fr" ? "fr_SN" : "en_US",
      siteName: site.name,
      url: site.url,
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const value = await lang();
  if (!isLocale(value)) notFound();

  return (
    <html lang={value} className={`${fontVariables} h-full antialiased`}>
      <body className="flex min-h-dvh flex-col bg-paper font-sans text-ink">
        <SiteFrame locale={value}>{children}</SiteFrame>
      </body>
    </html>
  );
}
