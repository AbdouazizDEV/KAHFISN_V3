import type { Metadata } from "next";
import { fontVariables } from "@/app/fonts";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { NotFoundMessage } from "@/components/layout/NotFoundMessage";
import { fr } from "@/i18n/fr";
import "./globals.css";

export const metadata: Metadata = {
  title: fr.ui.notFoundTitle,
};

export default function NotFound() {
  return (
    <html lang="fr" className={`${fontVariables} h-full antialiased`}>
      <body className="flex min-h-dvh flex-col bg-paper font-sans text-ink">
        <header className="border-b border-line bg-white">
          <Container className="flex h-[4.5rem] items-center">
            <Logo href="/fr" />
          </Container>
        </header>
        <main className="flex-1">
          <Container className="py-20 md:py-28">
            <NotFoundMessage
              title={fr.ui.notFoundTitle}
              lede={fr.ui.notFoundLede}
              home={fr.ui.backHome}
              href="/fr"
            />
          </Container>
        </main>
      </body>
    </html>
  );
}
