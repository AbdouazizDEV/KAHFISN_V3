import { Container } from "@/components/ui/Container";
import { IndexLabel } from "@/components/ui/IndexLabel";

export function PageIntro({
  index,
  title,
  lede,
}: {
  index: string;
  title: string;
  lede: string;
}) {
  return (
    <section className="border-b border-line">
      <Container className="py-16 md:py-24">
        <IndexLabel>{index}</IndexLabel>
        <h1 className="mt-6 max-w-3xl text-balance font-display text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold leading-[0.92] tracking-[-0.045em]">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-pretty text-lg text-muted">{lede}</p>
      </Container>
    </section>
  );
}
