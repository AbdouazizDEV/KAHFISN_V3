import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

export function Band({
  children,
  tone = "paper",
  id,
}: {
  children: ReactNode;
  tone?: "paper" | "ink";
  id?: string;
}) {
  return (
    <section
      id={id}
      className={
        tone === "ink"
          ? "border-b border-ink-line bg-ink text-paper"
          : "border-b border-line"
      }
    >
      <Container className="py-16 md:py-24">{children}</Container>
    </section>
  );
}
