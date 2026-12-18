import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { media } from "@/content/catalog";
import { ContactChannels } from "@/components/ui/ContactChannels";
import { site, mailHref, whatsappHref } from "@/config/site";
import { localizePath } from "@/i18n/config";
import { loadLocale } from "@/i18n/load";
import { pageAlternates } from "@/config/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/faq">): Promise<Metadata> {
  const { locale, dict } = await loadLocale(params);
  return {
    alternates: pageAlternates(locale, "/faq"), title: dict.pages.faq.title, description: dict.pages.faq.lede };
}

export default async function FaqPage({ params }: PageProps<"/[lang]/faq">) {
  const { locale, dict } = await loadLocale(params);
  const page = dict.pages.faq;
  const servicesLabel = dict.nav.find((item) => item.href === "/services")?.label;

  return (
    <>
      <section className="relative isolate min-h-[28rem] overflow-hidden border-b border-ink bg-ink text-paper md:min-h-[34rem]">
        <img
          src={media.pipeline}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[70%_center] opacity-40"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgb(11_15_12/0.94)_0%,rgb(11_15_12/0.78)_42%,rgb(11_15_12/0.35)_100%)]"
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

      <Container className="grid items-start gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)]">
        <div className="grid gap-14">
          {dict.faq.map((group, groupIndex) => (
            <section key={group.label} aria-labelledby={`faq-${groupIndex}`}>
              <h2
                id={`faq-${groupIndex}`}
                className="font-mono text-[11px] uppercase tracking-[0.22em] text-teal"
              >
                {group.label}
              </h2>
              <ul className="mt-4 border-t border-line">
                {group.items.map((item) => (
                  <li key={item.index} className="grid gap-3 border-b border-line py-6 md:grid-cols-[4rem_1fr]">
                    <p className="font-mono text-[11px] tracking-[0.14em] text-teal">{item.index}</p>
                    <div>
                      <h3 className="font-display text-2xl font-extrabold tracking-tight">{item.question}</h3>
                      <p className="mt-3 max-w-2xl text-pretty text-muted">{item.answer}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <aside className="border border-ink bg-ink p-6 text-paper md:p-8 lg:sticky lg:top-24">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-green">{dict.ui.contact}</p>
          <p className="mt-4 text-pretty text-paper-muted">{dict.pages.contact.lede}</p>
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
            {servicesLabel ? (
              <Button href={localizePath(locale, "/services")} variant="ghost">
                {servicesLabel}
              </Button>
            ) : null}
          </div>
        </aside>
      </Container>
    </>
  );
}
