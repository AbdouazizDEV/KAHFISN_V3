import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageIntro } from "@/components/layout/PageIntro";
import { ProjectList } from "@/components/home/ProjectList";
import { presentProjects } from "@/content/present";
import { loadLocale } from "@/i18n/load";

export async function generateMetadata({ params }: PageProps<"/[lang]/projets">): Promise<Metadata> {
  const { dict } = await loadLocale(params);
  return { title: dict.pages.projects.title, description: dict.pages.projects.lede };
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projets">) {
  const { locale, dict } = await loadLocale(params);
  const page = dict.pages.projects;
  return (
    <>
      <PageIntro index={page.index} title={page.title} lede={page.lede} />
      <Container className="py-8 md:py-12">
        <ProjectList items={presentProjects(locale)} />
      </Container>
    </>
  );
}
