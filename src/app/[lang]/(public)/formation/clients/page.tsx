import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { localizePath } from "@/i18n/config";
import { loadLocale } from "@/i18n/load";
import { pageAlternates } from "@/config/site";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/formation/clients">): Promise<Metadata> {
  const { locale, dict } = await loadLocale(params);
  return {
    alternates: pageAlternates(locale, "/formation/clients"), title: dict.training.client.title, description: dict.training.client.summary };
}

export default async function ClientTrainingPage({ params }: PageProps<"/[lang]/formation/clients">) {
  const { locale, dict } = await loadLocale(params);
  const training = dict.training;
  const offer = training.client;

  return (
    <>
      <section className="relative isolate min-h-[34rem] overflow-hidden border-b border-ink bg-ink text-paper md:min-h-[40rem]">
        <img
          src="/images/img4.jpeg"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[72%_center]"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgb(11_15_12/0.94)_0%,rgb(11_15_12/0.78)_34%,rgb(11_15_12/0.42)_58%,rgb(11_15_12/0.18)_100%)]"
          aria-hidden="true"
        />
        <Container className="relative flex min-h-[34rem] items-end py-16 md:min-h-[40rem] md:py-20">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-green">
              {offer.kicker}
              <span className="text-paper-muted"> · {training.online}</span>
            </p>
            <p className="mt-6 font-display text-7xl font-extrabold leading-none tracking-tight text-green md:text-8xl">
              {offer.mark}
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-paper-muted">{offer.markLabel}</p>
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-paper">
              {offer.title}
            </h1>
            <p className="mt-5 max-w-xl text-pretty text-lg text-paper-muted">{offer.summary}</p>
          </div>
        </Container>
      </section>

      <Container className="grid gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:items-start">
        <div>
          <p className="max-w-xl text-pretty text-lg">{offer.body}</p>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2">
            {offer.steps.map((step, index) => (
              <li key={step.title} className="border border-line bg-white p-5">
                <span className="font-mono text-[11px] tracking-[0.16em] text-teal">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 font-display text-xl font-extrabold tracking-tight">{step.title}</p>
                <p className="mt-2 text-pretty text-sm text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <aside className="border border-ink bg-ink p-6 text-paper md:p-8 lg:sticky lg:top-24">
          <p className="font-display text-4xl font-extrabold tracking-tight text-green">{offer.mark}</p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-paper-muted">{offer.markLabel}</p>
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
      </Container>
    </>
  );
}
