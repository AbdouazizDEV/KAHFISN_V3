import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ServiceList } from "@/components/home/ServiceList";
import { media } from "@/content/catalog";
import { presentServices } from "@/content/present";
import { loadLocale } from "@/i18n/load";
import { pageAlternates } from "@/config/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const { locale, dict } = await loadLocale(params);
  return {
    alternates: pageAlternates(locale, "/services"), title: dict.pages.services.title, description: dict.pages.services.lede };
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const { locale, dict } = await loadLocale(params);
  const page = dict.pages.services;

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-ink bg-ink text-paper">
        <img
          src={media.pipeline}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-50"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgb(11_15_12/0.92)_0%,rgb(11_15_12/0.72)_42%,rgb(11_15_12/0.28)_100%)]"
          aria-hidden="true"
        />
        <Container className="relative py-20 md:py-28">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-green">{page.index}</p>
          <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.6rem,5.4vw,4.6rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-paper">
            {page.title}
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg text-paper-muted">{page.lede}</p>
        </Container>
      </section>
      <Container className="py-14 md:py-20">
        <ServiceList items={presentServices(locale)} read={dict.ui.read} />
      </Container>
    </>
  );
}
