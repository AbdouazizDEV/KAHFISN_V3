import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Circuit } from "@/components/ui/Circuit";
import { Button } from "@/components/ui/Button";
import { site } from "@/config/site";
import { home } from "@/content/home";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";

export function Hero() {
  return (
    <section className="border-b border-line">
      <Container>
        <div className="grid lg:grid-cols-12">
          <div className="flex flex-col gap-10 py-14 lg:col-span-7 lg:border-r lg:border-line lg:py-20 lg:pr-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-teal">
              {home.hero.index}
            </p>
            <div>
              <h1 className="text-balance font-display text-[clamp(2.6rem,5.4vw,4.6rem)] font-extrabold leading-[0.9] tracking-[-0.045em]">
                {home.hero.title}
              </h1>
              <p className="mt-6 max-w-md text-pretty text-lg text-muted">{home.hero.lede}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/projets">{ui.seeProjects}</Button>
              <Button href="/contact" variant="line">
                {ui.write}
              </Button>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-10 border-t border-line py-10 lg:col-span-5 lg:border-t-0 lg:py-20 lg:pl-10">
            <Circuit variant="hero" className="max-w-sm" />
            <dl className="divide-y divide-line border-y border-line">
              <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-3">
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
                  {home.rail.place}
                </dt>
                <dd>{site.address.line}</dd>
              </div>
              <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-3">
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
                  {home.rail.since}
                </dt>
                <dd>{site.founded}</dd>
              </div>
              <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-3">
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-teal">
                  {home.rail.projects}
                </dt>
                <dd className="space-y-1">
                  {projects.map((project) => (
                    <p key={project.slug}>
                      <Link
                        href={`/projets/${project.slug}`}
                        className="underline decoration-line underline-offset-4 hover:decoration-green"
                      >
                        {project.title}
                      </Link>
                      <span className="font-mono text-xs text-muted"> {project.status}</span>
                    </p>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
