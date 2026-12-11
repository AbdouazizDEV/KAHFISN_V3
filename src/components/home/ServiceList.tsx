import Image from "next/image";
import Link from "next/link";

export function ServiceList({
  items,
  read,
}: {
  read: string;
  items: { href: string; index: string; icon: string; title: string; summary: string }[];
}) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((service) => (
        <li key={service.href}>
          <Link
            href={service.href}
            className="group flex h-full flex-col border border-line bg-white p-6 hover:border-teal"
          >
            <span className="flex items-start justify-between gap-4">
              <Image src={service.icon} alt="" width={56} height={56} />
              <span className="font-mono text-[11px] tracking-[0.14em] text-teal">{service.index}</span>
            </span>
            <span className="mt-6 font-display text-xl font-semibold tracking-tight group-hover:text-teal">
              {service.title}
            </span>
            <span className="mt-3 flex-1 text-pretty text-sm text-muted">{service.summary}</span>
            <span className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-teal">{read}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
