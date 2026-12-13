import { media, projectCatalog, serviceCatalog, teamCatalog, trainingCatalog } from "@/content/catalog";
import { localizePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export function presentServices(locale: Locale) {
  const dict = getDictionary(locale);
  return serviceCatalog.map((service) => ({
    slug: service.slug,
    index: service.index,
    icon: media.icons[service.icon],
    image: service.image,
    href: localizePath(locale, `/services/${service.slug}`),
    ...dict.services[service.slug],
  }));
}

export function presentService(locale: Locale, slug: string) {
  return presentServices(locale).find((service) => service.slug === slug);
}

export function presentLevels(locale: Locale) {
  const dict = getDictionary(locale);
  return trainingCatalog.map((level) => ({
    slug: level.slug,
    index: level.index,
    href: localizePath(locale, `/formation/${level.slug}`),
    ...dict.training.levels[level.slug],
  }));
}

export function presentLevel(locale: Locale, slug: string) {
  return presentLevels(locale).find((level) => level.slug === slug);
}

export type PresentedProject = {
  slug: string;
  index: string;
  title: string;
  href: string;
  logo: string;
  plate: "teal" | "ink" | "field";
  stack: readonly string[];
  sector: string;
  status: string;
  summary: string;
  body: string;
  points: string[];
  imageAlt: string;
  url: string;
};

export function presentProjects(locale: Locale): PresentedProject[] {
  const dict = getDictionary(locale);
  return projectCatalog.map((project) => {
    const copy = dict.home.showcases.find((item) => item.slug === project.slug);
    if (!copy) throw new Error(`Projet sans fiche : ${project.slug}`);
    return {
      slug: project.slug,
      index: project.index,
      stack: project.stack,
      logo: copy.logo,
      plate: copy.plate,
      href: localizePath(locale, `/projets/${project.slug}`),
      title: copy.name,
      url: copy.href,
      sector: copy.sector,
      status: dict.projects[project.slug].status,
      summary: copy.text,
      body: copy.body,
      points: copy.points,
      imageAlt: copy.alt,
    };
  });
}

export function presentProject(locale: Locale, slug: string) {
  return presentProjects(locale).find((project) => project.slug === slug);
}

export function presentTeam(locale: Locale) {
  const dict = getDictionary(locale);
  return teamCatalog.map((person) => ({
    ...person,
    role: dict.team[person.id].role,
  }));
}
