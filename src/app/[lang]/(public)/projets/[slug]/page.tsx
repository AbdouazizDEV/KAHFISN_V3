import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { PageIntro } from "@/components/layout/PageIntro";
import { projectCatalog } from "@/content/catalog";
import { presentProject } from "@/content/present";
import { loadLocale } from "@/i18n/load";

export function generateStaticParams() {
  return projectCatalog.map((project) => ({ slug: project.slug }));
}

export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/projets/[slug]">): Promise<Metadata> {
  const { locale } = await loadLocale(params);
  const { slug } = await params;
  const project = presentProject(locale, slug);
  if (!project) return { title: "Projet" };
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projets/[slug]">) {
  const { locale, dict } = await loadLocale(params);
  const { slug } = await params;
  const project = presentProject(locale, slug);
  if (!project) notFound();

  return (
    <>
      <PageIntro index={project.index} title={project.title} lede={project.summary} />
      <Container className="py-14 md:py-20">
        <p className="max-w-2xl text-pretty text-lg">{project.body}</p>
        <dl className="mt-10 max-w-2xl border-t border-line">
          <div className="grid gap-2 border-b border-line py-5 md:grid-cols-[14rem_1fr]">
            <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">{dict.ui.sector}</dt>
            <dd>{project.sector}</dd>
          </div>
          <div className="grid gap-2 border-b border-line py-5 md:grid-cols-[14rem_1fr]">
            <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">{dict.ui.state}</dt>
            <dd>{project.status}</dd>
          </div>
          {project.stack.length > 0 ? (
            <div className="grid gap-2 border-b border-line py-5 md:grid-cols-[14rem_1fr]">
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
                {dict.ui.stack}
              </dt>
              <dd className="font-mono text-sm">{project.stack.join(" · ")}</dd>
            </div>
          ) : null}
        </dl>
        <div className="mt-8 flex flex-col items-start gap-3">
          {project.url ? (
            <a
              href={project.url}
              className="text-sm underline decoration-line underline-offset-4 hover:decoration-green"
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.url.replace("https://", "")}
            </a>
          ) : null}
          {project.docsUrl ? (
            <a
              href={project.docsUrl}
              className="text-sm underline decoration-line underline-offset-4 hover:decoration-green"
              target="_blank"
              rel="noopener noreferrer"
            >
              {dict.ui.docs}
            </a>
          ) : null}
        </div>
      </Container>
    </>
  );
}
