import { localizePath, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

export function headerModel(locale: Locale, dict: Dictionary) {
  return {
    locale,
    homeHref: localizePath(locale, "/"),
    logoAlt: "KAHFI SN",
    navLabel: dict.ui.navLabel,
    menu: dict.ui.menu,
    close: dict.ui.close,
    contact: { href: localizePath(locale, "/contact"), label: dict.ui.contact },
    items: dict.nav.map((item) => ({
      href: localizePath(locale, item.href),
      label: item.label,
    })),
    languages: locales.map((item) => ({
      locale: item,
      label: item.toUpperCase(),
      current: item === locale,
    })),
    languageLabel: dict.ui.language,
  };
}

export type HeaderModel = ReturnType<typeof headerModel>;

export function footerModel(locale: Locale, dict: Dictionary) {
  return {
    homeHref: localizePath(locale, "/"),
    logoAlt: "KAHFI SN",
    slogan: dict.meta.slogan,
    address: "Dakar, Sénégal",
    navLabel: dict.ui.footerNavLabel,
    legalLabel: dict.ui.legalNavLabel,
    items: [
      ...dict.nav.map((item) => ({
        href: localizePath(locale, item.href),
        label: item.label,
      })),
      { href: localizePath(locale, "/contact"), label: dict.ui.contact },
    ],
    legal: dict.legal.map((item) => ({
      href: localizePath(locale, item.href),
      label: item.label,
    })),
  };
}

export type FooterModel = ReturnType<typeof footerModel>;
