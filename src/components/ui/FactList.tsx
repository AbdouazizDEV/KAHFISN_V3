import type { ReactNode } from "react";

export function FactList({
  items,
}: {
  items: { label: string; value: ReactNode }[];
}) {
  return (
    <dl className="border-t border-line">
      {items.map((item) => (
        <div
          key={item.label}
          className="grid gap-2 border-b border-line py-5 md:grid-cols-[14rem_1fr] md:gap-8"
        >
          <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
            {item.label}
          </dt>
          <dd className="max-w-xl text-pretty">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
