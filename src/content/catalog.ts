export const serviceCatalog = [
  { slug: "sites-web", index: "01", icon: "web", image: "/images/produits.jpg" },
  { slug: "applications-web", index: "02", icon: "app", image: "/images/Gemini_Generated_Image_nuqz3lnuqz3lnuqz.jpeg" },
  { slug: "applications-mobiles", index: "03", icon: "mobile", image: "/images/Gemini_Generated_Image_iooge1iooge1ioog.jpeg" },
  { slug: "logiciels-sur-mesure", index: "04", icon: "software", image: "/images/Gemini_Generated_Image_b5tua9b5tua9b5tu.jpeg" },
  { slug: "e-commerce", index: "05", icon: "shop", image: "/images/Gemini_Generated_Image_ncf1nuncf1nuncf1.jpeg" },
  { slug: "digitalisation", index: "06", icon: "flow", image: "/images/Gemini_Generated_Image_20x6ql20x6ql20x6.jpeg" },
  { slug: "intelligence-artificielle", index: "07", icon: "spark", image: "/images/Gemini_Generated_Image_ehzy5pehzy5pehzy.jpeg" },
  { slug: "automatisation", index: "08", icon: "loop", image: "/images/pipeline.jpg" },
  { slug: "api-integrations", index: "09", icon: "api", image: "/images/systeme.jpg" },
  { slug: "cloud-devops", index: "10", icon: "cloud", image: "/images/Gemini_Generated_Image_a1ptr5a1ptr5a1pt.jpeg" },
  { slug: "formation", index: "11", icon: "learn", image: "/images/workshop.jpg" },
  { slug: "conseil", index: "12", icon: "compass", image: "/images/Gemini_Generated_Image_kl56p1kl56p1kl56.jpeg" },
] as const;

export const trainingCatalog = [
  { slug: "debutant", index: "01" },
  { slug: "junior", index: "02" },
  { slug: "mid", index: "03" },
] as const;

export const projectCatalog = [
  {
    slug: "taggat-ma",
    index: "01",
    stack: ["Laravel", "Angular", "MySQL", "Redis", "Vue.js", "Swagger"],
    image: "/images/atelier.jpg",
  },
  {
    slug: "quzz-plus",
    index: "02",
    stack: [] as string[],
    image: "/images/systeme.jpg",
    url: "https://quizzp.com",
    docsUrl: "https://api.quizzp.com/api/docs",
  },
] as const;

export const teamCatalog = [
  { id: "ad", initials: "AD", name: "Abdou Aziz Diop" },
  { id: "kn", initials: "KN", name: "Khalifa Babacar Ngirane" },
  { id: "bn", initials: "BN", name: "Birame Ndiaye" },
  { id: "bd", initials: "BD", name: "Babacar Diaw" },
  { id: "aw", initials: "AW", name: "Awa Ndione Wade" },
  { id: "fd", initials: "FD", name: "Fatou Bintou Diallo" },
] as const;

export type ServiceSlug = (typeof serviceCatalog)[number]["slug"];
export type TrainingSlug = (typeof trainingCatalog)[number]["slug"];
export type ProjectSlug = (typeof projectCatalog)[number]["slug"];
export type TeamId = (typeof teamCatalog)[number]["id"];

export const media = {
  logo: "/images/logo.png",
  hero: "/images/produits.jpg",
  atelier: "/images/atelier.jpg",
  pipeline: "/images/pipeline.jpg",
  workshop: "/images/workshop.jpg",
  icons: {
    web: "/images/icons/web.svg",
    app: "/images/icons/app.svg",
    mobile: "/images/icons/mobile.svg",
    software: "/images/icons/software.svg",
    shop: "/images/icons/shop.svg",
    flow: "/images/icons/flow.svg",
    spark: "/images/icons/spark.svg",
    loop: "/images/icons/loop.svg",
    api: "/images/icons/api.svg",
    cloud: "/images/icons/cloud.svg",
    learn: "/images/icons/learn.svg",
    compass: "/images/icons/compass.svg",
  },
} as const;
