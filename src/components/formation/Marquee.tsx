import type { StackMark } from "@/content/stack-marks";

export function Marquee({
  label,
  items,
  reverse = false,
  tone = "ink",
}: {
  label: string;
  items: StackMark[];
  reverse?: boolean;
  tone?: "ink" | "teal";
}) {
  const rows = [items, items];
  const surface = tone === "teal" ? "bg-teal" : "bg-ink";

  return (
    <section className={`marquee border-t border-ink-line py-7 text-paper ${surface}`} aria-label={label}>
      <p className="px-5 font-mono text-[11px] uppercase tracking-[0.18em] text-green md:px-8">{label}</p>
      <div className="marquee-mask mt-4 overflow-hidden">
        <div className={`flex w-max ${reverse ? "marquee-track-reverse" : "marquee-track"}`}>
          {rows.map((row, copy) => (
            <ul key={copy} aria-hidden={copy === 1} className={`flex shrink-0 ${copy === 1 ? "marquee-clone" : ""}`}>
              {row.map((item) => (
                <li key={`${copy}-${item.name}`} className="px-3">
                  <span className={`flex items-center gap-3 border border-white/15 px-4 py-3 ${surface}`}>
                    <item.Icon aria-hidden className="h-7 w-7 shrink-0" color={item.color} />
                    <span className="font-display text-sm font-semibold tracking-tight text-paper">{item.name}</span>
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
