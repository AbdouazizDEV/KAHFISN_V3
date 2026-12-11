import { Band } from "@/components/ui/Band";
import { Button } from "@/components/ui/Button";
import { IndexLabel } from "@/components/ui/IndexLabel";
import { mailHref, site, whatsappHref } from "@/config/site";
import { home } from "@/content/home";
import { ui } from "@/content/ui";

export function ContactBand() {
  return (
    <Band tone="ink">
      <div className="grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <IndexLabel tone="green">{home.contact.index}</IndexLabel>
          <h2 className="mt-4 max-w-xl text-balance font-display text-[clamp(2rem,4vw,3.4rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">
            {home.contact.title}
          </h2>
          <p className="mt-5 max-w-sm text-pretty text-paper-muted">{home.contact.lede}</p>
        </div>
        <div className="flex flex-col items-start gap-3 md:col-span-5">
          <Button href={whatsappHref(ui.whatsappMessage)} variant="paper">
            {ui.whatsapp} {site.phoneDisplay}
          </Button>
          <Button href="/contact" variant="ghost">
            {ui.contact}
          </Button>
          <a href={mailHref()} className="break-all text-sm underline decoration-ink-line underline-offset-4 hover:decoration-green">
            {site.email}
          </a>
        </div>
      </div>
    </Band>
  );
}
