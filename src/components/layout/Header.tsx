"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { ContactIcon } from "@/components/ui/ContactChannels";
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

function motionMs() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return 0;
  return 460;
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
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const open = openPath === pathname;

  useEffect(() => {
    if (!open) {
      setVisible(false);
      const timer = window.setTimeout(() => setMounted(false), motionMs());
      return () => window.clearTimeout(timer);
    }
    setMounted(true);
    const first = requestAnimationFrame(() => {
      requestAnimationFrame(() => setVisible(true));
    });
    return () => cancelAnimationFrame(first);
  }, [open]);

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

  useEffect(() => {
    if (visible) {
      panelRef.current?.focus();
      return;
    }
    if (panelRef.current?.contains(document.activeElement)) {
      toggleRef.current?.focus();
    }
  }, [visible]);

  const contactCurrent = pathname === contactHref;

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
                  "group relative py-1 text-[13px] tracking-wide text-paper-muted transition-colors duration-300 hover:text-paper",
                  current && "font-medium text-paper",
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 -bottom-1 h-0.5 origin-left scale-x-0 bg-green transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100",
                    current && "scale-x-100",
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
                  "px-1.5 py-0.5 transition-colors duration-300",
                  language.current ? "bg-green text-ink" : "text-paper-muted hover:text-paper",
                )}
              >
                {language.label}
              </Link>
            ))}
          </nav>
          <Link
            href={contactHref}
            aria-current={contactCurrent ? "page" : undefined}
            className={cn(
              "hidden h-10 items-center bg-green px-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:bg-paper lg:inline-flex",
              contactCurrent && "outline outline-2 outline-offset-[3px] outline-paper",
            )}
          >
            {labels.contact}
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-paper lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            <span className="relative block size-5">
              <Menu
                strokeWidth={1.5}
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 size-5 transition duration-300 ease-out",
                  open && "rotate-90 scale-75 opacity-0",
                )}
              />
              <X
                strokeWidth={1.5}
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 size-5 transition duration-300 ease-out",
                  !open && "-rotate-90 scale-75 opacity-0",
                )}
              />
            </span>
            <span className="sr-only">{open ? labels.close : labels.menu}</span>
          </button>
        </div>
      </Container>
      {mounted ? (
        <div className={cn("menu-drawer lg:hidden", visible && "is-open")}>
          <div className="menu-drawer-clip">
            <nav
              ref={panelRef}
              id="menu-mobile"
              aria-label={labels.nav}
              aria-hidden={!visible}
              inert={!visible}
              tabIndex={-1}
              className="max-h-[calc(100dvh-4.5rem)] overflow-auto border-t border-white/10 bg-ink text-paper outline-none"
            >
              <Container className="py-6">
                <ol>
                  {items.map((item, index) => {
                    const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
                    return (
                      <li
                        key={item.href}
                        className="menu-item border-b border-white/10"
                        style={{ ["--i" as string]: index }}
                      >
                        <Link
                          href={item.href}
                          aria-current={current ? "page" : undefined}
                          className="flex items-baseline gap-4 py-4"
                        >
                          <span className={cn("font-mono text-[11px] tracking-[0.14em]", current ? "text-green" : "text-paper-muted")}>
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={cn(
                              "font-display text-3xl font-semibold tracking-tight",
                              current && "text-green",
                            )}
                          >
                            {item.label}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
                <div className="menu-item mt-6 flex flex-col gap-3" style={{ ["--i" as string]: items.length }}>
                  <Link
                    href={contactHref}
                    aria-current={contactCurrent ? "page" : undefined}
                    className="inline-flex h-11 items-center justify-center bg-green font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-ink"
                  >
                    {labels.contact}
                  </Link>
                  <a
                    href={whatsappHref}
                    className="inline-flex h-11 items-center justify-center gap-2 border border-white/20 text-sm"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ContactIcon kind="whatsapp" className="size-4" />
                    {labels.whatsapp}
                  </a>
                </div>
              </Container>
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}
