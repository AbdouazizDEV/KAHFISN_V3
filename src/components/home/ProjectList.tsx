import Link from "next/link";

export function ProjectList({
  items,
}: {
  items: {
    href: string;
    index: string;
    title: string;
    sector: string;
    status: string;
    summary: string;
    stack: readonly string[];
  }[];
}) {
  return (
    <ol className="border-b border-line">
      {items.map((project) => (
        <li key={project.href} className="border-t border-line">
          <Link href={project.href} className="group grid gap-4 py-8 md:grid-cols-12 md:gap-8 md:py-10">
            <span className="font-mono text-[11px] tracking-[0.14em] text-teal md:col-span-2">
              {project.index}
            </span>
            <span className="md:col-span-6">
              <span className="block font-display text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-none tracking-[-0.04em] group-hover:text-teal">
                {project.title}
              </span>
              <span className="mt-3 block text-sm text-muted">
                {project.sector}
                <span className="px-2 text-line">/</span>
                {project.status}
              </span>
            </span>
            <span className="md:col-span-4">
              <span className="block text-pretty text-muted">{project.summary}</span>
              {project.stack.length > 0 ? (
                <span className="mt-4 block font-mono text-[11px] leading-5 tracking-wide text-teal">
                  {project.stack.join(" · ")}
                </span>
              ) : null}
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
