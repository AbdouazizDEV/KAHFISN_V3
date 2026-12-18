import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { projectCatalog } from "@/content/catalog";
import { presentProject } from "@/content/present";
import { localizePath } from "@/i18n/config";
import { loadLocale } from "@/i18n/load";
import { pageAlternates } from "@/config/site";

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
  return {
    alternates: pageAlternates(locale, `/projets/${slug}`),
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projets/[slug]">) {
  const { locale, dict } = await loadLocale(params);
  const { slug } = await params;
  const project = presentProject(locale, slug);
  if (!project) notFound();

  return (
    <>
      <section className="border-b border-ink bg-ink text-paper">
        <Container className="grid items-end gap-10 py-16 md:py-24 lg:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)]">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-green">
              {project.index}
              <span className="text-paper-muted"> · {project.status}</span>
            </p>
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.6rem,5.4vw,4.6rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-paper">
              {project.title}
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg text-paper-muted">{project.summary}</p>
          </div>
          <span
            className={
              project.plate === "ink"
                ? "flex h-44 items-center justify-center border border-ink-line bg-ink px-6 md:h-56"
                : project.plate === "field"
                  ? "flex h-44 items-center justify-center border border-ink-line bg-white px-8 md:h-56"
                  : "flex h-44 items-center justify-center bg-teal px-8 md:h-56"
            }
          >
            <img
              src={project.logo}
              alt={project.imageAlt}
              className={
                project.plate === "ink" || project.plate === "field"
                  ? "h-auto w-full max-w-sm object-contain"
                  : "h-14 w-full max-w-md object-contain"
              }
            />
          </span>
        </Container>
      </section>

      <Container className="grid items-start gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)]">
        <div>
          <p className="max-w-xl text-pretty text-lg">{project.body}</p>
          <ul className="mt-10 border-b border-line">
            {project.points.map((point) => (
              <li key={point} className="border-t border-line py-3 text-pretty">
                {point}
              </li>
            ))}
          </ul>
        </div>
        <aside className="border border-ink bg-ink p-6 text-paper md:p-8 lg:sticky lg:top-24">
          <dl>
            <div className="border-b border-ink-line py-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-green">{dict.ui.sector}</dt>
              <dd className="mt-2">{project.sector}</dd>
            </div>
            <div className="border-b border-ink-line py-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-green">{dict.ui.state}</dt>
              <dd className="mt-2">{project.status}</dd>
            </div>
            {project.stack.length > 0 ? (
              <div className="border-b border-ink-line py-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-green">{dict.ui.stack}</dt>
                <dd className="mt-2 font-mono text-sm leading-6">{project.stack.join(" · ")}</dd>
              </div>
            ) : null}
          </dl>
          <div className="mt-8 flex flex-col items-start gap-3">
            {project.url ? (
              <Button href={project.url} variant="accent">
                {dict.home.storyAction}
              </Button>
            ) : null}
            <Button href={localizePath(locale, "/contact")} variant="ghost">
              {dict.ui.talk}
            </Button>
            <Button href={localizePath(locale, "/projets")} variant="ghost">
              {dict.pages.projects.index}
            </Button>
          </div>
        </aside>
      </Container>
    </>
  );
}
