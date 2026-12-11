import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { PageIntro } from "@/components/layout/PageIntro";
import { Team } from "@/components/home/Team";
import { media } from "@/content/catalog";
import { presentTeam } from "@/content/present";
import { loadLocale } from "@/i18n/load";

export async function generateMetadata({ params }: PageProps<"/[lang]/a-propos">): Promise<Metadata> {
  const { dict } = await loadLocale(params);
  return { title: dict.pages.about.title, description: dict.pages.about.lede };
}

export default async function AboutPage({ params }: PageProps<"/[lang]/a-propos">) {
  const { locale, dict } = await loadLocale(params);
  const page = dict.pages.about;
  return (
    <>
      <PageIntro index={page.index} title={page.title} lede={page.lede} />
      <Container className="pb-4">
        <Image src={media.atelier} alt={dict.home.splitAlt} width={1400} height={1050} className="h-auto w-full" />
      </Container>
      <Team title={dict.pages.teamTitle} lede={dict.pages.teamLede} people={presentTeam(locale)} />
    </>
  );
}
