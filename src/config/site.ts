import type { Locale } from "@/i18n/config";

export const site = {
  name: "KAHFI SN",
  slogan: "Transformons vos idées en solutions numériques.",
  description:
    "KAHFI SN conçoit et développe des sites web, des applications mobiles et des logiciels sur mesure à Dakar, du cadrage à la mise en ligne.",
  url: "https://www.kahfisn.net",
  locale: "fr-SN",
  email: "contact@kahfisn.net",
  phoneDisplay: "+221 77 298 01 05",
  whatsapp: "221772980105",
  address: {
    locality: "Dakar",
    country: "Sénégal",
    line: "Dakar, Sénégal",
  },
  founded: "2025",
  copyrightYear: "2026",
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/kahfisn",
    },
  ],
} as const;

export function pageAlternates(locale: Locale, path: string) {
  const suffix = path === "/" ? "" : path;
  const withLocale = (value: Locale) => `${site.url}/${value}${suffix}`;
  return {
    canonical: withLocale(locale),
    languages: {
      fr: withLocale("fr"),
      en: withLocale("en"),
      "x-default": withLocale("fr"),
    },
  };
}

export function mailHref() {
  return `mailto:${site.email}`;
}

export function whatsappHref(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
