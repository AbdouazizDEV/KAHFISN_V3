import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { presentService } from "@/content/present";
import { localizePath } from "@/i18n/config";
import { loadLocale } from "@/i18n/load";
import { pageAlternates } from "@/config/site";
import { serviceCatalog } from "@/content/catalog";

export function generateStaticParams() {
  return serviceCatalog.map((service) => ({ slug: service.slug }));
}

export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { locale } = await loadLocale(params);
  const { slug } = await params;
  const service = presentService(locale, slug);
  if (!service) return { title: "Service" };
  return {
    alternates: pageAlternates(locale, `/services/${slug}`),
    title: service.title,
    description: service.summary,
  };
}

export default async function ServicePage({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { locale, dict } = await loadLocale(params);
  const { slug } = await params;
  const service = presentService(locale, slug);
  if (!service) notFound();

  return (
    <>
      <section className="border-b border-ink bg-ink text-paper">
        <Container className="py-16 md:py-24">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-green">
            {service.index}
            <span className="text-paper-muted"> · {dict.pages.services.index}</span>
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.5rem,5vw,4.4rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-paper">
            {service.title}
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg text-paper-muted">{service.summary}</p>
          <Button href={localizePath(locale, "/contact")} variant="accent" className="mt-8">
            {dict.ui.talk}
          </Button>
        </Container>
      </section>
      <Container className="grid items-start gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Image
          src={service.image}
          alt={service.imageAlt}
          width={1400}
          height={900}
          className="h-auto w-full border border-line"
          priority
        />
        <div>
          <p className="max-w-xl text-pretty text-lg">{service.body}</p>
          <h2 className="mt-10 font-display text-2xl font-extrabold tracking-tight">{dict.ui.included}</h2>
          <ul className="mt-4 border-b border-line">
            {service.points.map((point) => (
              <li key={point} className="border-t border-line py-3 text-pretty">
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={localizePath(locale, "/contact")} variant="accent">
              {dict.ui.contact}
            </Button>
            <Button href={localizePath(locale, "/services")} variant="line">
              {dict.pages.services.index}
            </Button>
          </div>
        </div>
      </Container>
    </>
  );
}
