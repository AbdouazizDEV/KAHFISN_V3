export const site = {
  name: "KAHFI SN",
  slogan: "Transformons vos idées en solutions numériques.",
  description:
    "KAHFI SN conçoit et développe des sites, des applications et des plateformes sur mesure à Dakar.",
  url: "https://kahfisn.netlify.app",
  locale: "fr-SN",
  email: "kahficontact1010@gmail.com",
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

export function mailHref() {
  return `mailto:${site.email}`;
}

export function whatsappHref(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
