import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { media } from "@/content/catalog";
import { presentServices } from "@/content/present";
import { localizePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

export function Landing({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const services = presentServices(locale);
  const features = dict.home.featureSlugs.map(
    (slug) => services.find((service) => service.slug === slug)!,
  );
  const stories = [
    ...dict.home.showcases.filter((item) => item.published).map((item) => ({
      href: item.href,
      external: true,
      title: item.name,
      text: item.text,
      alt: item.alt,
      logo: item.logo,
      plate: item.plate,
    })),
    {
      href: localizePath(locale, "/formation"),
      external: false,
      title: dict.pages.formation.title,
      text: dict.pages.formation.lede,
      alt: dict.pages.formation.title,
      image: media.workshop,
    },
  ];

  return (
    <>
      <section className="relative isolate min-h-[40rem] overflow-hidden border-b border-ink text-paper lg:min-h-[calc(100dvh-4.5rem)]">
        <img
          src="/images/Gemini_Generated_Gif_u4rxlru4rxlru4rx.gif"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right motion-reduce:hidden"
        />
        <img
          src={media.hero}
          alt=""
          className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover object-right motion-reduce:block"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgb(11_15_12/0.82)_0%,rgb(11_15_12/0.45)_34%,rgb(11_15_12/0.12)_58%,transparent_74%)]"
          aria-hidden="true"
        />
        <Container className="relative flex min-h-[40rem] items-center py-16 lg:min-h-[calc(100dvh-4.5rem)]">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-green">KAHFI SN</p>
            <h1 className="mt-5 font-display text-[clamp(2.7rem,5.6vw,4.8rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-paper">
              {dict.home.heroTitle}
              <span className="mt-3 block text-green">{dict.home.heroAccent}</span>
            </h1>
            <p className="mt-6 max-w-md text-pretty text-lg text-paper-muted">{dict.home.heroLede}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={localizePath(locale, "/projets")} variant="accent">
                {dict.nav.find((item) => item.href === "/projets")?.label}
              </Button>
              <Button href={localizePath(locale, "/contact")} variant="ghost">
                {dict.ui.contact}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-white" aria-label={dict.home.clientsLabel}>
        <Container className="py-12 md:py-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
            {dict.home.clientsLabel}
          </p>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {dict.home.showcases.filter((item) => item.published).map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col border border-line hover:border-teal"
                >
                  <span
                    className={
                      item.plate === "ink"
                        ? "relative block h-28 overflow-hidden bg-ink"
                        : "flex h-28 items-center justify-center bg-teal px-8"
                    }
                  >
                    <img
                      src={item.logo}
                      alt={item.alt}
                      className={
                        item.plate === "ink"
                          ? "absolute top-1/2 left-1/2 h-[230%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2"
                          : "h-11 w-full object-contain"
                      }
                    />
                  </span>
                  <span className="border-t border-line p-5">
                    <span className="block font-display text-xl font-semibold tracking-tight">
                      {item.name}
                    </span>
                    <span className="mt-1 block text-sm text-muted">{item.text}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-b border-line">
        <Container className="py-16 md:py-20">
          <div className="max-w-xl">
            <h2 className="font-display text-[clamp(1.8rem,3vw,2.6rem)] font-extrabold tracking-tight">
              {dict.home.featuresTitle}
            </h2>
            <p className="mt-4 text-pretty text-muted">{dict.home.featuresLede}</p>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <li key={feature.slug} className="border border-line bg-white p-6">
                <Image src={feature.icon} alt="" width={64} height={64} />
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">
                  <Link href={feature.href} className="hover:text-teal">
                    {feature.title}
                  </Link>
                </h3>
                <p className="mt-3 text-pretty text-sm text-muted">{feature.summary}</p>
                <Button href={localizePath(locale, "/contact")} variant="accent" className="mt-6">
                  {dict.home.featureAction}
                </Button>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-b border-line bg-white">
        <Container className="grid items-center gap-10 py-16 md:py-20 lg:grid-cols-2">
          <div className="relative">
            <span className="absolute top-0 left-0 z-10 h-10 w-1 bg-green" aria-hidden="true" />
            <Image
              src={media.atelier}
              alt={dict.home.splitAlt}
              width={1400}
              height={1050}
              className="h-auto w-full border border-line"
            />
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
              {dict.home.splitLabel}
            </p>
            <h2 className="mt-4 font-display text-[clamp(1.8rem,3vw,2.6rem)] font-extrabold tracking-tight">
              {dict.home.splitTitle}
            </h2>
            <p className="mt-4 max-w-md text-pretty text-muted">{dict.home.splitLede}</p>
            <Button href={localizePath(locale, "/a-propos")} variant="accent" className="mt-8">
              {dict.home.splitAction}
            </Button>
          </div>
        </Container>
      </section>

      <section className="border-b border-ink bg-ink text-paper">
        <Container className="grid gap-10 py-14 md:grid-cols-[1fr_2fr] md:items-center md:py-16">
          <h2 className="max-w-xs font-display text-2xl font-extrabold tracking-tight text-paper">
            {dict.home.statsTitle}
          </h2>
          <dl className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {dict.home.stats.map((stat) => (
              <div key={stat.label} className="border-t border-ink-line pt-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper-muted">
                  {stat.label}
                </dt>
                <dd className="mt-2 font-display text-3xl font-extrabold tracking-tight text-green">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="border-b border-line bg-white">
        <Container className="grid items-center gap-10 py-16 md:py-20 lg:grid-cols-2">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
              {dict.home.buildLabel}
            </p>
            <h2 className="mt-4 font-display text-[clamp(1.8rem,3vw,2.6rem)] font-extrabold tracking-tight">
              {dict.home.buildTitle}
            </h2>
            <p className="mt-4 max-w-md text-pretty text-muted">{dict.home.buildLede}</p>
            <Button href={localizePath(locale, "/services")} variant="accent" className="mt-8">
              {dict.home.buildAction}
            </Button>
          </div>
          <div className="relative">
            <span className="absolute top-0 left-0 z-10 h-10 w-1 bg-green" aria-hidden="true" />
            <Image
              src={media.pipeline}
              alt={dict.home.buildAlt}
              width={1400}
              height={788}
              className="h-auto w-full border border-line"
            />
          </div>
        </Container>
      </section>

      <section className="border-b border-line">
        <Container className="py-16 md:py-20">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
              {dict.home.storiesLabel}
            </p>
            <h2 className="mt-4 font-display text-[clamp(1.8rem,3vw,2.6rem)] font-extrabold tracking-tight">
              {dict.home.storiesTitle}
            </h2>
            <p className="mt-4 text-pretty text-muted">{dict.home.storiesLede}</p>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {stories.map((story) => {
              const body = (
                <>
                  {"logo" in story ? (
                    <span
                      className={
                        story.plate === "ink"
                          ? "relative block h-44 overflow-hidden bg-ink"
                          : "flex h-44 items-center justify-center bg-teal px-8"
                      }
                    >
                      <img
                        src={story.logo}
                        alt={story.alt}
                        className={
                          story.plate === "ink"
                            ? "absolute top-1/2 left-1/2 h-[150%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2"
                            : "h-12 w-full object-contain"
                        }
                      />
                    </span>
                  ) : (
                    <Image
                      src={story.image}
                      alt={story.alt}
                      width={900}
                      height={600}
                      className="h-44 w-full object-cover"
                    />
                  )}
                  <span className="flex flex-1 flex-col p-5">
                    <span className="font-display text-xl font-semibold tracking-tight">{story.title}</span>
                    <span className="mt-2 block text-pretty text-sm text-muted">{story.text}</span>
                    <span className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-teal">
                      {story.external ? dict.home.storyAction : dict.pages.formation.index}
                    </span>
                  </span>
                </>
              );
              return (
                <li key={story.href} className="flex bg-white">
                  {story.external ? (
                    <a
                      href={story.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-full w-full flex-col border border-line hover:border-teal"
                    >
                      {body}
                    </a>
                  ) : (
                    <Link
                      href={story.href}
                      className="flex h-full w-full flex-col border border-line hover:border-teal"
                    >
                      {body}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section className="bg-ink text-paper">
        <Container className="flex flex-col items-start gap-8 py-16 md:flex-row md:items-end md:justify-between md:py-24">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-green">KAHFI SN</p>
            <h2 className="mt-4 font-display text-[clamp(1.8rem,3vw,2.8rem)] font-extrabold tracking-tight text-paper">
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
