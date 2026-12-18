import type { IconType } from "react-icons";
import { FaLinkedinIn } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { SiWhatsapp } from "react-icons/si";

export type ContactKind = "email" | "whatsapp" | "linkedin";

const marks: Record<ContactKind, { Icon: IconType; color: string }> = {
  email: { Icon: MdEmail, color: "#EA4335" },
  whatsapp: { Icon: SiWhatsapp, color: "#25D366" },
  linkedin: { Icon: FaLinkedinIn, color: "#0A66C2" },
};

export function ContactIcon({
  kind,
  className = "size-5",
}: {
  kind: ContactKind;
  className?: string;
}) {
  const { Icon, color } = marks[kind];
  return <Icon className={className} color={color} aria-hidden="true" />;
}

export function ContactChannels({
  emailLabel,
  email,
  emailHref,
  whatsappLabel,
  phone,
  whatsappHref,
  linkedinLabel,
  linkedinHref,
  linkedinValue = "KAHFI SN",
}: {
  emailLabel: string;
  email: string;
  emailHref: string;
  whatsappLabel: string;
  phone: string;
  whatsappHref: string;
  linkedinLabel: string;
  linkedinHref: string;
  linkedinValue?: string;
}) {
  const items: {
    kind: ContactKind;
    label: string;
    value: string;
    href: string;
    external: boolean;
  }[] = [
    { kind: "email", label: emailLabel, value: email, href: emailHref, external: false },
    { kind: "whatsapp", label: whatsappLabel, value: phone, href: whatsappHref, external: true },
    { kind: "linkedin", label: linkedinLabel, value: linkedinValue, href: linkedinHref, external: true },
  ];

  return (
    <ul className="border-b border-ink-line">
      {items.map((item) => (
        <li key={item.kind} className="border-t border-ink-line">
          <a
            href={item.href}
            className="group flex items-center gap-3 py-3"
            {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <span className="flex size-10 shrink-0 items-center justify-center border border-ink-line bg-ink transition-colors duration-300 group-hover:border-green">
              <ContactIcon kind={item.kind} className="size-[18px]" />
            </span>
            <span className="min-w-0">
              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-paper-muted">
                {item.label}
              </span>
              <span className="mt-0.5 block break-all text-sm text-paper transition-colors duration-300 group-hover:text-green">
                {item.value}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
