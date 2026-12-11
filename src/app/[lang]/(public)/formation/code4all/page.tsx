import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { presentLevels } from "@/content/present";
import { localizePath } from "@/i18n/config";
import { loadLocale } from "@/i18n/load";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/formation/code4all">): Promise<Metadata> {
  const { dict } = await loadLocale(params);
  return { title: dict.training.code4all.title, description: dict.training.code4all.summary };
}

export default async function Code4AllPage({ params }: PageProps<"/[lang]/formation/code4all">) {
  const { locale, dict } = await loadLocale(params);
  const training = dict.training;
  const offer = training.code4all;
  const levels = presentLevels(locale);

  return (
    <>
      <section className="border-b border-ink bg-ink text-paper">
        <Container className="py-16 md:py-24">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-green">
            {offer.kicker}
            <span className="text-paper-muted"> · {offer.mark}</span>
            <span className="text-paper-muted"> · {training.online}</span>
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.3rem,4.8vw,4.2rem)] font-extrabold leading-[0.96] tracking-[-0.045em] text-paper">
            {training.line}
            <span className="mt-3 block text-green">{training.lineRest}</span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg text-paper-muted">{offer.summary}</p>
        </Container>
      </section>

      <Container className="grid gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div>
          <p className="max-w-xl text-pretty text-lg">{offer.body}</p>
          <h2 className="mt-12 font-display text-2xl font-extrabold tracking-tight">{training.methodTitle}</h2>
          <p className="mt-4 max-w-xl text-pretty text-muted">{training.methodLede}</p>
          <ol className="mt-8 border-b border-line">
            {training.steps.map((step, index) => (
              <li key={step.title} className="border-t border-line py-4">
                <p className="font-display text-lg font-semibold tracking-tight">
                  <span className="mr-3 font-mono text-[11px] tracking-[0.14em] text-teal">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {step.title}
                </p>
                <p className="mt-2 text-pretty text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <aside className="h-fit border border-ink bg-ink p-6 text-paper md:p-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-green">{offer.mark}</p>
          <ul className="mt-6 border-b border-ink-line">
            {offer.branches.map((branch) => (
              <li key={branch} className="border-t border-ink-line py-3 text-pretty">
                {branch}
              </li>
            ))}
          </ul>
          <ul className="mt-6 space-y-2 text-sm text-paper-muted">
            {offer.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </aside>
      </Container>

      <section className="border-t border-line bg-white">
        <Container className="py-14 md:py-16">
          <h2 className="font-display text-2xl font-extrabold tracking-tight">{training.levelsTitle}</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {levels.map((level) => (
              <li key={level.slug}>
                <Link href={level.href} className="group block border border-line p-5 hover:border-teal">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-teal">{level.index}</span>
                  <span className="mt-3 block font-display text-xl font-semibold tracking-tight group-hover:text-teal">
                    {level.title}
                  </span>
                  <span className="mt-2 block text-pretty text-sm text-muted">{level.audience}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Button href={localizePath(locale, "/contact")} variant="accent" className="mt-10">
            {dict.ui.talk}
          </Button>
        </Container>
      </section>
    </>
  );
}
