import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { getDictionary } from "@/i18n/get-dictionary";
import { localizePath, locales, type Locale } from "@/i18n/config";
import { mailHref, site, whatsappHref } from "@/config/site";

export function SiteFrame({ locale, children }: { locale: Locale; children: ReactNode }) {
  const dict = getDictionary(locale);
  const items = dict.nav.map((item) => ({
    href: localizePath(locale, item.href),
    label: item.label,
  }));
  const languages = locales.map((code) => ({
    code,
    label: code.toUpperCase(),
    href: `/${code}`,
    current: code === locale,
  }));

  return (
    <>
      <a href="#contenu" className="skip-link">
        {dict.ui.skip}
      </a>
      <Header
        homeHref={localizePath(locale, "/")}
        items={items}
        languages={languages}
        labels={{
          nav: dict.ui.navLabel,
          menu: dict.ui.menu,
          close: dict.ui.close,
          contact: dict.ui.contact,
          language: dict.ui.language,
          whatsapp: `${dict.ui.whatsapp} · ${site.phoneDisplay}`,
        }}
        contactHref={localizePath(locale, "/contact")}
        whatsappHref={whatsappHref(dict.ui.whatsappMessage)}
      />
      <main id="contenu" className="flex-1">
        {children}
      </main>
      <Footer
        locale={locale}
        slogan={dict.meta.slogan}
        address={site.address.line}
        items={[...items, { href: localizePath(locale, "/contact"), label: dict.ui.contact }]}
        legal={dict.legal.map((item) => ({
          href: localizePath(locale, item.href),
          label: item.label,
        }))}
        labels={{
          nav: dict.ui.footerNavLabel,
          legal: dict.ui.legalNavLabel,
          email: dict.ui.email,
          whatsapp: dict.ui.whatsapp,
        }}
        email={site.email}
        emailHref={mailHref()}
        phone={site.phoneDisplay}
        phoneHref={whatsappHref(dict.ui.whatsappMessage)}
        socials={site.socials}
        copyright={`© ${site.copyrightYear} ${site.name}`}
      />
    </>
  );
}
