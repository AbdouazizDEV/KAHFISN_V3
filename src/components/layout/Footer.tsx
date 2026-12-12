import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ContactChannels } from "@/components/ui/ContactChannels";
import { Logo } from "@/components/ui/Logo";
import type { Locale } from "@/i18n/config";

type Item = { href: string; label: string };

export function Footer({
  locale,
  slogan,
  address,
  items,
  legal,
  labels,
  email,
  emailHref,
  phone,
  phoneHref,
  socials,
  copyright,
}: {
  locale: Locale;
  slogan: string;
  address: string;
  items: Item[];
  legal: Item[];
  labels: { nav: string; legal: string; email: string; whatsapp: string };
  email: string;
  emailHref: string;
  phone: string;
  phoneHref: string;
  socials: readonly { label: string; href: string }[];
  copyright: string;
}) {
  return (
    <footer className="bg-ink text-paper">
      <Container className="grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <Logo href={`/${locale}`} tone="paper" />
          <p className="mt-6 max-w-xs text-pretty text-paper-muted">{slogan}</p>
          <p className="mt-4 text-sm text-paper-muted">{address}</p>
        </div>
        <nav aria-label={labels.nav} className="md:col-span-3">
          <ul className="space-y-2">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm hover:text-green">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-5">
          <ContactChannels
            emailLabel={labels.email}
            email={email}
            emailHref={emailHref}
            whatsappLabel={labels.whatsapp}
            phone={phone}
            whatsappHref={phoneHref}
            linkedinLabel={socials[0]?.label ?? "LinkedIn"}
            linkedinHref={socials[0]?.href ?? "https://www.linkedin.com/company/kahfisn"}
          />
        </div>
      </Container>
      <Container className="flex flex-col gap-4 border-t border-ink-line py-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-paper-muted">{copyright}</p>
        <nav aria-label={labels.legal}>
          <ul className="flex gap-5 text-sm">
            {legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
