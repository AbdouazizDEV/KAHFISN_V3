import type { Metadata } from "next";
import Link from "next/link";
import { Marquee } from "@/components/formation/Marquee";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { devopsMarks, frameworkMarks, languageMarks } from "@/content/stack-marks";
import { presentLevels } from "@/content/present";
import { localizePath } from "@/i18n/config";
import { loadLocale } from "@/i18n/load";
import { pageAlternates } from "@/config/site";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/formation/code4all">): Promise<Metadata> {
  const { locale, dict } = await loadLocale(params);
  return {
    alternates: pageAlternates(locale, "/formation/code4all"), title: dict.training.code4all.title, description: dict.training.code4all.summary };
}

export default async function Code4AllPage({ params }: PageProps<"/[lang]/formation/code4all">) {
  const { locale, dict } = await loadLocale(params);
  const training = dict.training;
  const offer = training.code4all;
  const levels = presentLevels(locale);

  return (
    <>
      <section className="relative isolate min-h-[34rem] overflow-hidden border-b border-ink bg-ink text-paper md:min-h-[40rem]">
        <img
          src="/images/img5.jpeg"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgb(11_15_12/0.9)_0%,rgb(11_15_12/0.62)_36%,rgb(11_15_12/0.2)_64%,transparent_82%)]"
          aria-hidden="true"
        />
        <Container className="relative flex min-h-[34rem] items-center py-16 md:min-h-[40rem] md:py-20">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-green">
              {offer.kicker}
              <span className="text-paper-muted"> · {offer.mark}</span>
              <span className="text-paper-muted"> · {training.online}</span>
            </p>
            <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.2rem,4.6vw,4rem)] font-extrabold leading-[0.96] tracking-[-0.045em] text-paper">
              {training.line}
              <span className="mt-3 block text-green">{training.lineRest}</span>
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg text-paper-muted">{offer.summary}</p>
          </div>
        </Container>
      </section>

      <Container className="py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:items-start">
          <div>
            <p className="max-w-xl text-pretty text-lg">{offer.body}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {offer.branches.map((branch) => (
                <li key={branch} className="border border-line bg-white px-3 py-2 text-sm">
                  {branch}
                </li>
              ))}
            </ul>
          </div>
          <aside className="border border-ink bg-ink p-6 text-paper md:p-8 lg:sticky lg:top-24">
            <p className="font-display text-3xl font-extrabold tracking-tight text-green">{offer.mark}</p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-paper-muted">{training.online}</p>
            <ul className="mt-6 border-b border-ink-line">
              {offer.points.map((point) => (
                <li key={point} className="border-t border-ink-line py-3 text-pretty">
                  {point}
                </li>
              ))}
            </ul>
            <Button href={localizePath(locale, "/contact")} variant="accent" className="mt-8">
              {dict.ui.talk}
            </Button>
          </aside>
        </div>

        <div className="mt-16 border-t border-line pt-12">
          <h2 className="max-w-xl font-display text-[clamp(1.8rem,3vw,2.6rem)] font-extrabold tracking-tight">
            {training.methodTitle}
          </h2>
          <p className="mt-4 max-w-xl text-pretty text-muted">{training.methodLede}</p>
          <ol className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {training.steps.map((step, index) => (
              <li key={step.title} className="border border-line bg-white p-5">
                <span className="font-mono text-[11px] tracking-[0.16em] text-teal">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 font-display text-lg font-extrabold tracking-tight">{step.title}</p>
                <p className="mt-2 text-pretty text-sm text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>

      <section className="border-t border-ink bg-ink text-paper">
        <Container className="py-14 md:py-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-green">{offer.title}</p>
          <h2 className="mt-4 max-w-2xl font-display text-[clamp(1.8rem,3vw,2.6rem)] font-extrabold tracking-tight">
            {training.levelsTitle}
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {levels.map((level) => (
              <li key={level.slug}>
                <Link href={level.href} className="group block h-full border border-ink-line p-5 hover:border-green">
                  <span className="font-mono text-[11px] tracking-[0.16em] text-green">{level.index}</span>
                  <span className="mt-3 block font-display text-2xl font-extrabold tracking-tight text-paper group-hover:text-green">
                    {level.title}
                  </span>
                  <span className="mt-3 block text-pretty text-sm text-paper-muted">{level.audience}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Marquee label={offer.languagesLabel} items={languageMarks} />
      <Marquee label={offer.frameworksLabel} items={frameworkMarks} reverse tone="teal" />
      <Marquee label={offer.devopsLabel} items={devopsMarks} />
    </>
  );
}
