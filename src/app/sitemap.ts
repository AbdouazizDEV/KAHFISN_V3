import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import {
  projectCatalog,
  serviceCatalog,
  trainingCatalog,
} from "@/content/catalog";
import { locales } from "@/i18n/config";

const staticPaths = [
  "",
  "/services",
  "/solutions",
  "/projets",
  "/formation",
  "/formation/clients",
  "/formation/code4all",
  "/a-propos",
  "/faq",
  "/contact",
  "/mentions-legales",
  "/confidentialite",
] as const;

const dynamicPaths = [
  ...serviceCatalog.map((item) => `/services/${item.slug}`),
  ...projectCatalog.map((item) => `/projets/${item.slug}`),
  ...trainingCatalog.map((item) => `/formation/${item.slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [...staticPaths, ...dynamicPaths].map((path) => {
    const withLocale = (locale: string) => `${site.url}/${locale}${path}`;
    return {
      url: withLocale(locales[0]),
      lastModified,
      changeFrequency: path === "" ? "monthly" : "weekly",
      priority:
        path === ""
          ? 1
          : path === "/mentions-legales" || path === "/confidentialite"
            ? 0.3
            : 0.8,
      alternates: {
        languages: {
          fr: withLocale("fr"),
          en: withLocale("en"),
        },
      },
    };
  });
}
