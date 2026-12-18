import type { Metadata } from "next";
import { Landing } from "@/components/home/Landing";
import { loadLocale } from "@/i18n/load";
import { pageAlternates } from "@/config/site";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { locale, dict } = await loadLocale(params);
  return {
    alternates: pageAlternates(locale, ""),
    title: { absolute: dict.meta.title },
    description: dict.meta.description,
  };
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { locale, dict } = await loadLocale(params);
  return <Landing locale={locale} dict={dict} />;
}
