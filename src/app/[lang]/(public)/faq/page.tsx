import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageIntro } from "@/components/layout/PageIntro";
import { loadLocale } from "@/i18n/load";

export async function generateMetadata({ params }: PageProps<"/[lang]/faq">): Promise<Metadata> {
  const { dict } = await loadLocale(params);
  return { title: dict.pages.faq.title, description: dict.pages.faq.lede };
}

export default async function FaqPage({ params }: PageProps<"/[lang]/faq">) {
  const { dict } = await loadLocale(params);
  const page = dict.pages.faq;
  return (
    <>
      <PageIntro index={page.index} title={page.title} lede={page.lede} />
      <Container className="py-8 md:py-12">
        <ul className="border-t border-line">
          {dict.faq.map((item) => (
            <li key={item.index} className="grid gap-3 border-b border-line py-6 md:grid-cols-[4rem_1fr]">
              <p className="font-mono text-[11px] tracking-[0.14em] text-teal">{item.index}</p>
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight">{item.question}</h2>
                <p className="mt-2 max-w-2xl text-pretty text-muted">{item.answer}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
