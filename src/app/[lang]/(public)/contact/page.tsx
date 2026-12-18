import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/contact/ContactForm";
import { media } from "@/content/catalog";
import { ContactChannels } from "@/components/ui/ContactChannels";
import { mailHref, site, whatsappHref } from "@/config/site";
import { loadLocale } from "@/i18n/load";
import { pageAlternates } from "@/config/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { locale, dict } = await loadLocale(params);
  return {
    alternates: pageAlternates(locale, "/contact"), title: dict.pages.contact.title, description: dict.pages.contact.lede };
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { dict } = await loadLocale(params);
  const page = dict.pages.contact;

  return (
    <>
      <section className="relative isolate min-h-[24rem] overflow-hidden border-b border-ink bg-ink text-paper md:min-h-[28rem]">
        <img
          src={media.workshop}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[70%_center] opacity-40"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,rgb(11_15_12/0.94)_0%,rgb(11_15_12/0.78)_42%,rgb(11_15_12/0.32)_100%)]"
          aria-hidden="true"
        />
        <Container className="relative flex min-h-[24rem] items-end py-16 md:min-h-[28rem] md:py-20">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-green">{page.index}</p>
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.6rem,5.4vw,4.6rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-paper">
              {page.title}
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg text-paper-muted">{page.lede}</p>
          </div>
        </Container>
      </section>

      <Container className="grid items-start gap-10 py-14 md:py-20 lg:grid-cols-[minmax(0,1.25fr)_minmax(16rem,0.75fr)]">
        <ContactForm copy={page.form} email={site.email} whatsappBase={`https://wa.me/${site.whatsapp}`} />
        <aside className="border border-ink bg-ink p-6 text-paper md:p-8 lg:sticky lg:top-24">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-green">{dict.ui.address}</p>
          <p className="mt-2">{site.address.line}</p>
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
        </aside>
      </Container>
    </>
  );
}
