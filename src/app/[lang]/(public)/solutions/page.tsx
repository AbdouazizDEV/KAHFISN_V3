import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { media } from "@/content/catalog";
import { localizePath } from "@/i18n/config";
import { loadLocale } from "@/i18n/load";
import { pageAlternates } from "@/config/site";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/solutions">): Promise<Metadata> {
  const { locale, dict } = await loadLocale(params);
  return {
    alternates: pageAlternates(locale, "/solutions"), title: dict.pages.solutions.title, description: dict.pages.solutions.lede };
}

export default async function SolutionsPage({ params }: PageProps<"/[lang]/solutions">) {
  const { locale, dict } = await loadLocale(params);
  const page = dict.pages.solutions;

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-ink bg-ink text-paper">
        <img
          src={media.hero}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-45"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgb(11_15_12/0.92)_0%,rgb(11_15_12/0.72)_46%,rgb(11_15_12/0.3)_100%)]"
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

      <Container className="grid gap-10 py-14 md:py-20">
        {dict.home.showcases.filter((item) => item.published).map((item, index) => {
          const crop = item.plate === "ink";
          const logo = (
            <span
              className={
                crop
                  ? "flex h-52 items-center justify-center bg-ink px-6 md:h-full md:min-h-80"
                  : "flex h-52 items-center justify-center bg-teal px-10 md:h-full md:min-h-80"
              }
            >
              <img
                src={item.logo}
                alt={item.alt}
                className={
                  crop
                    ? "h-auto w-full max-w-md object-contain"
                    : "h-16 w-full max-w-lg object-contain"
                }
              />
            </span>
          );
          const copy = (
            <div className="flex flex-col p-6 md:p-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">{item.sector}</p>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight">{item.name}</h2>
              <p className="mt-4 text-pretty text-muted">{item.body}</p>
              <ul className="mt-6 border-b border-line">
                {item.points.map((point) => (
                  <li key={point} className="border-t border-line py-3 text-pretty">
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={item.href} variant="accent">
                  {dict.home.storyAction}
                </Button>
                <Button href={localizePath(locale, "/contact")} variant="line">
                  {dict.ui.talk}
                </Button>
              </div>
            </div>
          );

          return (
            <article key={item.href} className="grid overflow-hidden border border-line bg-white lg:grid-cols-2">
              {index % 2 === 0 ? (
                <>
                  {logo}
                  {copy}
                </>
              ) : (
                <>
                  <div className="lg:order-2">{logo}</div>
                  <div className="lg:order-1">{copy}</div>
                </>
              )}
            </article>
          );
        })}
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
