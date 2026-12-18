import type { Metadata, Viewport } from "next";
import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { fontVariables } from "@/app/fonts";
import { SiteFrame } from "@/components/layout/SiteFrame";
import { site } from "@/config/site";
import { presentServices } from "@/content/present";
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
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: value === "fr" ? "fr_SN" : "en_US",
      siteName: site.name,
      url: site.url,
      title: dict.meta.title,
      description: dict.meta.description,
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#0b0f0c",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const value = await lang();
  if (!isLocale(value)) notFound();
  const dict = getDictionary(value);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organisation`,
        name: site.name,
        url: site.url,
        slogan: site.slogan,
        description: dict.meta.description,
        email: site.email,
        telephone: `+${site.whatsapp}`,
        foundingDate: site.founded,
        logo: `${site.url}/images/logo.png`,
        address: {
          "@type": "PostalAddress",
          addressLocality: site.address.locality,
          addressCountry: "SN",
        },
        sameAs: site.socials.map((social) => social.href),
        knowsAbout: presentServices(value).map((service) => service.title),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#site`,
        name: site.name,
        url: site.url,
        inLanguage: ["fr", "en"],
        publisher: { "@id": `${site.url}/#organisation` },
      },
    ],
  };

  return (
    <html lang={value} className={`${fontVariables} h-full antialiased`}>
      <body className="flex min-h-dvh flex-col bg-paper font-sans text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteFrame locale={value}>{children}</SiteFrame>
      </body>
    </html>
  );
}
