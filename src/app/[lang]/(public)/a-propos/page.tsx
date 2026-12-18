import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Team } from "@/components/home/Team";
import { media } from "@/content/catalog";
import { presentTeam } from "@/content/present";
import { ContactChannels } from "@/components/ui/ContactChannels";
import { site, mailHref, whatsappHref } from "@/config/site";
import { localizePath } from "@/i18n/config";
import { loadLocale } from "@/i18n/load";
import { pageAlternates } from "@/config/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/a-propos">): Promise<Metadata> {
  const { locale, dict } = await loadLocale(params);
  return {
    alternates: pageAlternates(locale, "/a-propos"), title: dict.pages.about.title, description: dict.pages.about.lede };
}

export default async function AboutPage({ params }: PageProps<"/[lang]/a-propos">) {
  const { locale, dict } = await loadLocale(params);
  const page = dict.pages.about;
  const projectsLabel = dict.nav.find((item) => item.href === "/projets")?.label;

  return (
    <>
      <section className="relative isolate min-h-[28rem] overflow-hidden border-b border-ink bg-ink text-paper md:min-h-[34rem]">
        <img
          src={media.atelier}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[70%_center] opacity-45"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgb(11_15_12/0.92)_0%,rgb(11_15_12/0.72)_42%,rgb(11_15_12/0.28)_100%)]"
          aria-hidden="true"
        />
        <Container className="relative flex min-h-[28rem] items-end py-16 md:min-h-[34rem] md:py-24">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-green">{page.index}</p>
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.6rem,5.4vw,4.6rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-paper">
              {page.title}
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg text-paper-muted">{page.lede}</p>
          </div>
        </Container>
      </section>

      <Container className="grid items-start gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)]">
        <div>
          <p className="max-w-xl text-pretty text-lg">{page.body}</p>
          <p className="mt-4 max-w-xl text-pretty text-muted">{page.remote}</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {page.crafts.map((craft, index) => (
              <li key={craft.title} className="border border-line bg-white p-5">
                <span className="font-mono text-[11px] tracking-[0.16em] text-teal">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 font-display text-xl font-extrabold tracking-tight">{craft.title}</p>
                <p className="mt-2 text-pretty text-sm text-muted">{craft.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <aside className="border border-ink bg-ink p-6 text-paper md:p-8 lg:sticky lg:top-24">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-green">{dict.ui.address}</p>
          <p className="mt-2">{site.address.line}</p>
          <p className="mt-6 font-display text-4xl font-extrabold tracking-tight text-green">{site.founded}</p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-paper-muted">
            {dict.home.stats[0]?.label}
          </p>
          <div className="mt-6">
            <ContactChannels
              emailLabel={dict.ui.email}
              email={site.email}
              emailHref={mailHref()}
              whatsappLabel={dict.ui.whatsapp}
              phone={site.phoneDisplay}
              whatsappHref={whatsappHref(dict.ui.whatsappMessage)}
              linkedinLabel={site.socials[0].label}
              linkedinHref={site.socials[0].href}
            />
          </div>
          <div className="mt-8 flex flex-col items-start gap-3">
            <Button href={localizePath(locale, "/contact")} variant="accent">
              {dict.ui.talk}
            </Button>
            {projectsLabel ? (
              <Button href={localizePath(locale, "/projets")} variant="ghost">
                {projectsLabel}
              </Button>
            ) : null}
          </div>
        </aside>
      </Container>

      <Team title={dict.pages.teamTitle} lede={dict.pages.teamLede} people={presentTeam(locale)} />

      <section className="bg-ink text-paper">
        <Container className="grid gap-10 py-14 md:grid-cols-[1fr_2fr] md:items-center md:py-16">
          <h2 className="max-w-xs font-display text-2xl font-extrabold tracking-tight text-paper">
            {dict.home.statsTitle}
          </h2>
          <dl className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {dict.home.stats.map((stat) => (
              <div key={stat.label} className="border-t border-ink-line pt-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-paper-muted">{stat.label}</dt>
                <dd className="mt-2 font-display text-3xl font-extrabold tracking-tight text-green">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
        <Container className="flex flex-col items-start gap-8 border-t border-ink-line py-16 md:flex-row md:items-end md:justify-between md:py-20">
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
