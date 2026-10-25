import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/profile";

export function Works() {
  return (
    <section id="works" className="border-t border-line bg-stone px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-14 max-w-3xl font-display text-4xl leading-tight md:text-6xl">Selected works.</h2>

        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article key={project.name} className="group">
              <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                {"preview" in project && project.preview ? (
                  <Image
                    src={project.preview}
                    alt={`${project.name} website`}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-end bg-gradient-to-br from-[#2a2a2a] to-ink p-6 transition-transform duration-500 group-hover:scale-105">
                    <span className="font-display text-3xl leading-tight text-white/90">{project.name}</span>
                  </div>
                )}
              </div>

              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl leading-tight">{project.name}</h3>
                  <p className="mt-1 text-sm font-medium uppercase tracking-[0.15em] text-accent">{project.type}</p>
                </div>
                {"href" in project && project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.name}`}
                    className="mt-1 shrink-0 text-ink transition hover:text-accent"
                  >
                    <ArrowUpRight className="size-6" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
              <p className="mt-3 line-clamp-3 text-muted">{project.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
