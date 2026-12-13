import { Button } from "@/components/ui/Button";

export function ProjectList({
  items,
  read,
  open,
}: {
  items: {
    href: string;
    index: string;
    title: string;
    sector: string;
    status: string;
    summary: string;
    stack: readonly string[];
    logo: string;
    plate: "teal" | "ink" | "field";
    imageAlt: string;
    url: string;
  }[];
  read: string;
  open: string;
}) {
  return (
    <ol className="grid gap-8">
      {items.map((project, index) => {
        const plate = (
          <span
            className={
              project.plate === "ink"
                ? "flex h-52 items-center justify-center bg-ink px-6 md:h-full md:min-h-80"
                : project.plate === "field"
                  ? "flex h-52 items-center justify-center bg-white px-8 md:h-full md:min-h-80"
                  : "flex h-52 items-center justify-center bg-teal px-10 md:h-full md:min-h-80"
            }
          >
            <img
              src={project.logo}
              alt={project.imageAlt}
              className={
                project.plate === "ink"
                  ? "h-auto w-full max-w-md object-contain"
                  : project.plate === "field"
                    ? "h-auto w-full max-w-md object-contain"
                    : "h-16 w-full max-w-lg object-contain"
              }
            />
          </span>
        );
        const copy = (
          <div className="flex flex-col p-6 md:p-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
              {project.index}
              <span className="text-muted"> · {project.status}</span>
            </p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold leading-none tracking-[-0.04em]">
              {project.title}
            </h2>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{project.sector}</p>
            <p className="mt-4 text-pretty text-muted">{project.summary}</p>
            {project.stack.length > 0 ? (
              <p className="mt-6 font-mono text-[11px] leading-5 tracking-wide text-teal">{project.stack.join(" · ")}</p>
            ) : null}
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={project.href} variant="accent">
                {read}
              </Button>
              {project.url ? (
                <Button href={project.url} variant="line">
                  {open}
                </Button>
              ) : null}
            </div>
          </div>
        );

        return (
          <li key={project.href}>
            <article className="grid overflow-hidden border border-line bg-white lg:grid-cols-2">
              {index % 2 === 0 ? (
                <>
                  {plate}
                  {copy}
                </>
              ) : (
                <>
                  <div className="lg:order-2">{plate}</div>
                  <div className="lg:order-1">{copy}</div>
                </>
              )}
            </article>
          </li>
        );
      })}
    </ol>
  );
}
