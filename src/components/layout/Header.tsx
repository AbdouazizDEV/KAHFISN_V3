"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/cn";

function swapLocale(pathname: string, code: Locale) {
  const segments = pathname.split("/");
  if (segments[1] === "fr" || segments[1] === "en") {
    segments[1] = code;
    return segments.join("/") || `/${code}`;
  }
  return `/${code}`;
}

type Item = { href: string; label: string };

export function Header({
  homeHref,
  items,
  languages,
  labels,
  contactHref,
  whatsappHref,
}: {
  homeHref: string;
  items: Item[];
  languages: { code: Locale; label: string; href: string; current: boolean }[];
  labels: {
    nav: string;
    menu: string;
    close: string;
    contact: string;
    language: string;
    whatsapp: string;
  };
  contactHref: string;
  whatsappHref: string;
}) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <header className="site-header sticky top-0 z-40">
      <Container className="flex h-[4.5rem] items-center justify-between gap-4">
        <Logo href={homeHref} />
        <nav aria-label={labels.nav} className="hidden items-center gap-7 lg:flex">
          {items.map((item) => {
            const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "relative py-1 text-[13px] tracking-wide text-paper-muted hover:text-paper",
                  current && "text-paper",
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-green",
                    current ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-3">
          <nav
            aria-label={labels.language}
            className="flex items-center gap-1 border border-white/15 px-1.5 py-1 font-mono text-[11px]"
          >
            {languages.map((language) => (
              <Link
                key={language.code}
                href={swapLocale(pathname, language.code)}
                hrefLang={language.code}
                lang={language.code}
                aria-current={language.current ? "true" : undefined}
                className={cn(
                  "px-1.5 py-0.5",
                  language.current ? "bg-green text-ink" : "text-paper-muted hover:text-paper",
                )}
              >
                {language.label}
              </Link>
            ))}
          </nav>
          <Link
            href={contactHref}
            className="hidden h-10 items-center bg-green px-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink hover:bg-paper lg:inline-flex"
          >
            {labels.contact}
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-paper lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            {open ? (
              <X strokeWidth={1.5} className="size-5" aria-hidden="true" />
            ) : (
              <Menu strokeWidth={1.5} className="size-5" aria-hidden="true" />
            )}
            <span className="sr-only">{open ? labels.close : labels.menu}</span>
          </button>
        </div>
      </Container>
      {open ? (
        <nav
          id="menu-mobile"
          aria-label={labels.nav}
          className="max-h-[calc(100dvh-4.5rem)] overflow-auto border-t border-white/10 bg-ink text-paper lg:hidden"
        >
          <Container className="py-6">
            <ol>
              {items.map((item, index) => (
                <li key={item.href} className="border-b border-white/10">
                  <Link href={item.href} className="flex items-baseline gap-4 py-4">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-green">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-3xl font-semibold tracking-tight">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                href={contactHref}
                className="inline-flex h-11 items-center justify-center bg-green font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink"
              >
                {labels.contact}
              </Link>
              <a
                href={whatsappHref}
                className="inline-flex h-11 items-center justify-center border border-white/20 text-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                {labels.whatsapp}
              </a>
            </div>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
