import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ProjectList } from "@/components/home/ProjectList";
import { media } from "@/content/catalog";
import { presentProjects } from "@/content/present";
import { localizePath } from "@/i18n/config";
import { loadLocale } from "@/i18n/load";
import { pageAlternates } from "@/config/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/projets">): Promise<Metadata> {
  const { locale, dict } = await loadLocale(params);
  return {
    alternates: pageAlternates(locale, "/projets"), title: dict.pages.projects.title, description: dict.pages.projects.lede };
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projets">) {
  const { locale, dict } = await loadLocale(params);
  const page = dict.pages.projects;

  return (
    <>
      <section className="relative isolate min-h-[28rem] overflow-hidden border-b border-ink bg-ink text-paper md:min-h-[34rem]">
        <img
          src={media.atelier}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[70%_center] opacity-45"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgb(11_15_12/0.92)_0%,rgb(11_15_12/0.72)_42%,rgb(11_15_12/0.28)_100%)]"
          aria-hidden="true"
        />
        <Container className="relative flex min-h-[28rem] items-end py-16 md:min-h-[34rem] md:py-24">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-green">{page.index}</p>
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.6rem,5.4vw,4.6rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-paper">
              {page.title}
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg text-paper-muted">{page.lede}</p>
          </div>
        </Container>
      </section>

      <Container className="py-14 md:py-20">
        <ProjectList items={presentProjects(locale)} read={dict.ui.read} open={dict.home.storyAction} />
      </Container>

      <section className="bg-ink text-paper">
        <Container className="flex flex-col items-start gap-8 py-16 md:flex-row md:items-end md:justify-between md:py-20">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-green">KAHFI SN</p>
            <h2 className="mt-4 font-display text-[clamp(1.8rem,3vw,2.6rem)] font-extrabold tracking-tight text-paper">
              {dict.home.ctaTitle}
            </h2>
            <p className="mt-4 text-pretty text-paper-muted">{dict.home.ctaLede}</p>
          </div>
          <Button href={localizePath(locale, "/contact")} variant="accent">
            {dict.ui.contact}
          </Button>
        </Container>
      </section>
    </>
  );
}
