import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { trainingCatalog } from "@/content/catalog";
import { presentLevel, presentLevels } from "@/content/present";
import { localizePath } from "@/i18n/config";
import { loadLocale } from "@/i18n/load";
import { pageAlternates } from "@/config/site";

export function generateStaticParams() {
  return trainingCatalog.map((level) => ({ level: level.slug }));
}

export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/formation/[level]">): Promise<Metadata> {
  const { locale } = await loadLocale(params);
  const { level } = await params;
  const track = presentLevel(locale, level);
  if (!track) return { title: "Formation" };
  return {
    alternates: pageAlternates(locale, `/formation/${level}`),
    title: track.title,
    description: track.summary,
  };
}

export default async function FormationLevelPage({
  params,
}: PageProps<"/[lang]/formation/[level]">) {
  const { locale, dict } = await loadLocale(params);
  const { level } = await params;
  const track = presentLevel(locale, level);
  if (!track) notFound();

  const training = dict.training;
  const others = presentLevels(locale).filter((item) => item.slug !== track.slug);

  return (
    <>
      <section className="border-b border-ink bg-ink text-paper">
        <Container className="py-16 md:py-24">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-green">
            {dict.training.code4all.title}
            <span className="text-paper-muted">
              {" "}
              · {track.index} · {dict.training.online}
            </span>
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.5rem,5vw,4.4rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-paper">
            {track.title}
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg text-paper">{track.audience}</p>
          <p className="mt-4 max-w-xl text-pretty text-paper-muted">{track.summary}</p>
        </Container>
      </section>

      <Container className="grid gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <aside className="h-fit border border-ink bg-ink p-6 text-paper md:p-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-green">{training.alreadyLabel}</p>
          <p className="mt-4 text-pretty text-paper-muted">{track.already}</p>
        </aside>
        <div>
          <h2 className="font-display text-2xl font-extrabold tracking-tight">{training.skillsLabel}</h2>
          <ol className="mt-6 border-b border-line">
            {track.skills.map((skill, index) => (
              <li key={skill.title} className="border-t border-line py-4">
                <p className="font-display text-lg font-semibold tracking-tight">
                  <span className="mr-3 font-mono text-[11px] tracking-[0.14em] text-teal">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {skill.title}
                </p>
                <p className="mt-2 text-pretty text-muted">{skill.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>

      <section className="border-t border-line bg-white">
        <Container className="py-14 md:py-16">
          <h2 className="font-display text-2xl font-extrabold tracking-tight">{training.proofLabel}</h2>
          <p className="mt-4 max-w-2xl text-pretty text-lg">{track.proof}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={localizePath(locale, "/contact")} variant="accent">
              {dict.ui.talk}
            </Button>
            <Button href={localizePath(locale, "/formation")} variant="line">
              {dict.pages.formation.index}
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            {others.map((item) => (
              <li key={item.slug}>
                <Link href={item.href} className="font-mono text-[11px] uppercase tracking-[0.14em] text-teal">
                  {item.index} {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
