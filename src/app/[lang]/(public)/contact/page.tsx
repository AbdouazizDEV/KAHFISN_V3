import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { FactList } from "@/components/ui/FactList";
import { PageIntro } from "@/components/layout/PageIntro";
import { mailHref, site, whatsappHref } from "@/config/site";
import { loadLocale } from "@/i18n/load";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { dict } = await loadLocale(params);
  return { title: dict.pages.contact.title, description: dict.pages.contact.lede };
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { dict } = await loadLocale(params);
  const page = dict.pages.contact;
  return (
    <>
      <PageIntro index={page.index} title={page.title} lede={page.lede} />
      <Container className="py-8 md:py-12">
        <FactList
          items={[
            {
              label: dict.ui.email,
              value: (
                <a href={mailHref()} className="underline decoration-line underline-offset-4">
                  {site.email}
                </a>
              ),
            },
            {
              label: dict.ui.whatsapp,
              value: (
                <a
                  href={whatsappHref(dict.ui.whatsappMessage)}
                  className="underline decoration-line underline-offset-4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {site.phoneDisplay}
                </a>
              ),
            },
            { label: dict.ui.address, value: site.address.line },
            ...site.socials.map((social) => ({
              label: social.label,
              value: (
                <a
                  href={social.href}
                  className="underline decoration-line underline-offset-4"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.href.replace("https://", "")}
                </a>
              ),
            })),
          ]}
        />
      </Container>
    </>
  );
}
