import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { presentLevels } from "@/content/present";
import { localizePath } from "@/i18n/config";
import { loadLocale } from "@/i18n/load";
import { pageAlternates } from "@/config/site";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/formation">): Promise<Metadata> {
  const { locale, dict } = await loadLocale(params);
  return {
    alternates: pageAlternates(locale, "/formation"), title: dict.pages.formation.title, description: dict.pages.formation.lede };
}

export default async function FormationPage({ params }: PageProps<"/[lang]/formation">) {
  const { locale, dict } = await loadLocale(params);
  const page = dict.pages.formation;
  const training = dict.training;
  const levels = presentLevels(locale);
  const offers = [
    {
      href: localizePath(locale, "/formation/clients"),
      kicker: training.client.kicker,
      title: training.client.title,
      mark: training.client.mark,
      markLabel: training.client.markLabel,
      summary: training.client.summary,
    },
    {
      href: localizePath(locale, "/formation/code4all"),
      kicker: training.code4all.kicker,
      title: training.code4all.title,
      mark: training.code4all.mark,
      markLabel: training.code4all.markLabel,
      summary: training.code4all.summary,
    },
  ];

  return (
    <>
      <section className="relative isolate min-h-[32rem] overflow-hidden border-b border-ink bg-ink text-paper md:min-h-[38rem]">
        <img
          src="/images/IMG3.jpeg"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[72%_center]"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgb(11_15_12/0.88)_0%,rgb(11_15_12/0.55)_36%,rgb(11_15_12/0.18)_62%,transparent_78%)]"
          aria-hidden="true"
        />
        <Container className="relative flex min-h-[32rem] items-center py-20 md:min-h-[38rem] md:py-28">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-green">
              {page.index}
              <span className="text-paper-muted"> · {training.online}</span>
            </p>
            <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.5rem,5vw,4.6rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-paper">
              {page.title}
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg text-paper-muted">{training.offersLede}</p>
          </div>
        </Container>
      </section>

      <section className="border-b border-line">
        <Container className="py-16 md:py-20">
          <h2 className="max-w-xl font-display text-[clamp(1.8rem,3vw,2.6rem)] font-extrabold tracking-tight">
            {training.offersTitle}
          </h2>
          <ul className="mt-12 grid gap-6 lg:grid-cols-2">
            {offers.map((offer) => (
              <li key={offer.href}>
                <Link
                  href={offer.href}
                  className="group flex h-full flex-col border border-line bg-white p-6 hover:border-teal md:p-8"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">{offer.kicker}</span>
                  <span className="mt-6 font-display text-5xl font-extrabold tracking-tight text-ink">{offer.mark}</span>
                  <span className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{offer.markLabel}</span>
                  <span className="mt-6 font-display text-2xl font-extrabold tracking-tight group-hover:text-teal">
                    {offer.title}
                  </span>
                  <span className="mt-4 flex-1 text-pretty text-muted">{offer.summary}</span>
                  <span className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-teal">{training.see}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-b border-line bg-ink text-paper">
        <Container className="py-16 md:py-20">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-green">{training.code4all.title}</p>
          <h2 className="mt-4 max-w-3xl font-display text-[clamp(1.8rem,3.4vw,3rem)] font-extrabold leading-[1.02] tracking-tight text-paper">
            {training.line}
            <span className="mt-2 block text-green">{training.lineRest}</span>
          </h2>
          <p className="mt-6 max-w-xl text-pretty text-paper-muted">{training.levelsLede}</p>
          <ul className="mt-12 grid gap-6 lg:grid-cols-3">
            {levels.map((level) => (
              <li key={level.slug}>
                <Link href={level.href} className="group flex h-full flex-col border border-ink-line p-6 hover:border-green">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-green">{level.index}</span>
                  <span className="mt-4 font-display text-2xl font-extrabold tracking-tight text-paper group-hover:text-green">
                    {level.title}
                  </span>
                  <span className="mt-3 flex-1 text-pretty text-sm text-paper-muted">{level.summary}</span>
                  <span className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-green">{training.open}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-white">
        <Container className="flex flex-col items-start gap-8 py-16 md:flex-row md:items-end md:justify-between md:py-20">
          <div className="max-w-xl">
            <h2 className="font-display text-[clamp(1.8rem,3vw,2.6rem)] font-extrabold tracking-tight">{training.ask}</h2>
            <p className="mt-4 text-pretty text-muted">{training.askLede}</p>
          </div>
          <Button href={localizePath(locale, "/contact")} variant="accent">
            {dict.ui.contact}
          </Button>
        </Container>
      </section>
    </>
  );
}
