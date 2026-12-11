import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { FactList } from "@/components/ui/FactList";
import { PageIntro } from "@/components/layout/PageIntro";
import { loadLocale } from "@/i18n/load";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/confidentialite">): Promise<Metadata> {
  const { dict } = await loadLocale(params);
  return { title: dict.pages.privacy.title, description: dict.pages.privacy.lede };
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/confidentialite">) {
  const { dict } = await loadLocale(params);
  const page = dict.pages.privacy;
  return (
    <>
      <PageIntro index={page.index} title={page.title} lede={page.lede} />
      <Container className="py-8 md:py-12">
        <FactList items={dict.privacy.map((item) => ({ label: item.label, value: item.text }))} />
      </Container>
    </>
  );
}
