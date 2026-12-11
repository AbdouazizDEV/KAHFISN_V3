import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { localizePath } from "@/i18n/config";
import { loadLocale } from "@/i18n/load";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/formation/clients">): Promise<Metadata> {
  const { dict } = await loadLocale(params);
  return { title: dict.training.client.title, description: dict.training.client.summary };
}

export default async function ClientTrainingPage({ params }: PageProps<"/[lang]/formation/clients">) {
  const { locale, dict } = await loadLocale(params);
  const training = dict.training;
  const offer = training.client;

  return (
    <>
      <section className="border-b border-ink bg-ink text-paper">
        <Container className="py-16 md:py-24">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-green">
            {offer.kicker}
            <span className="text-paper-muted"> · {training.online}</span>
          </p>
          <p className="mt-6 font-display text-6xl font-extrabold tracking-tight text-green md:text-8xl">{offer.mark}</p>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-paper-muted">{offer.markLabel}</p>
          <h1 className="mt-6 max-w-3xl font-display text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-paper">
            {offer.title}
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg text-paper-muted">{offer.summary}</p>
        </Container>
      </section>
      <Container className="grid gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div>
          <p className="max-w-xl text-pretty text-lg">{offer.body}</p>
          <ol className="mt-10 border-b border-line">
            {offer.steps.map((step, index) => (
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
        <aside className="h-fit border border-line bg-white p-6 md:p-8">
          <ul className="border-b border-line">
            {offer.points.map((point) => (
              <li key={point} className="border-t border-line py-3 text-pretty">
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
