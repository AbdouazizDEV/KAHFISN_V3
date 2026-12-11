import { Band } from "@/components/ui/Band";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/content/home";
import { cn } from "@/lib/cn";

const edge = ["md:border-r", "lg:border-r", "md:border-r", ""] as const;

export function Method() {
  return (
    <Band>
      <SectionHeading
        index={home.method.index}
        title={home.method.title}
        lede={home.method.lede}
      />
      <ol className="mt-12 grid border-t border-line md:grid-cols-2 lg:grid-cols-4">
        {home.method.steps.map((step, index) => (
          <li
            key={step.index}
            className={cn("border-b border-line py-8 md:px-6 md:first:pl-0", edge[index])}
          >
            <p className="font-mono text-[11px] tracking-[0.16em] text-teal">{step.index}</p>
            <h3 className="mt-8 font-display text-2xl font-semibold tracking-tight">
              {step.title}
            </h3>
            <p className="mt-3 max-w-xs text-pretty text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Band>
  );
}
