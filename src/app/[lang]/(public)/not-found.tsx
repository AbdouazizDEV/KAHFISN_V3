import { lang } from "next/root-params";
import { Container } from "@/components/ui/Container";
import { NotFoundMessage } from "@/components/layout/NotFoundMessage";
import { isLocale, localizePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function PublicNotFound() {
  const value = await lang();
  const locale = isLocale(value) ? value : "fr";
  const dict = getDictionary(locale);
  return (
    <Container className="py-20 md:py-28">
      <NotFoundMessage
        title={dict.ui.notFoundTitle}
        lede={dict.ui.notFoundLede}
        home={dict.ui.backHome}
        href={localizePath(locale, "/")}
      />
    </Container>
  );
}
