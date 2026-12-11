import Link from "next/link";

export function NotFoundMessage({
  title,
  lede,
  home,
  href,
}: {
  title: string;
  lede: string;
  home: string;
  href: string;
}) {
  return (
    <>
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-teal">404</p>
      <h1 className="mt-6 max-w-xl font-display text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold leading-[0.92] tracking-[-0.045em]">
        {title}
      </h1>
      <p className="mt-5 max-w-md text-muted">{lede}</p>
      <Link href={href} className="mt-8 inline-flex h-11 items-center bg-ink px-4 text-sm font-medium text-paper">
        {home}
      </Link>
    </>
  );
}
