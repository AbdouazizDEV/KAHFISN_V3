export type Project = {
  slug: string;
  index: string;
  title: string;
  sector: string;
  status: string;
  summary: string;
  body: string;
  stack: string[];
  url?: string;
  docsUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "taggat-ma",
    index: "01",
    title: "TAGGAT MA",
    sector: "Éducation",
    status: "Réalisé",
    summary: "Plateforme pour l'éducation : parcours, contenus et accès.",
    body: "Une plateforme éducative construite pour organiser les parcours, les contenus et les accès.",
    stack: ["Laravel", "Angular", "MySQL", "Redis", "Vue.js", "Swagger"],
  },
  {
    slug: "quzz-plus",
    index: "02",
    title: "QUZZ+",
    sector: "Web et mobile",
    status: "En développement",
    summary: "Application de quiz, en cours de construction, sur le web et sur mobile.",
    body: "Le site est consultable. La documentation de l'API est publique. Le produit continue d'être développé.",
    stack: [],
    url: "https://quizzp.com",
    docsUrl: "https://api.quizzp.com/api/docs",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
