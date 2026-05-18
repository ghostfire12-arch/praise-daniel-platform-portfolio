import { ArchitectureFlow } from "@/components/ui/architecture-flow";
import { MagneticCard, Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/profile";

const accentMap = {
  teal: "from-teal/20",
  amber: "from-amber/20",
  violet: "from-violet/20",
  sky: "from-sky/20"
} as const;

export function Projects() {
  return (
    <section id="work" className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Selected Systems"
          title="Proof-led case studies."
          copy="Each project is framed as a business system: the problem surface, the architecture, the integrations, and the operational value."
        />

        <div className="space-y-6">
          {projects.map((project, index) => (
            <MagneticCard key={project.name}>
              <Reveal delay={index * 0.04}>
                <article className="premium-border relative overflow-hidden rounded-2xl bg-panel2/70 p-5 md:p-8">
                  <div className={`absolute inset-0 bg-gradient-to-br ${accentMap[project.color as keyof typeof accentMap]} via-transparent to-transparent opacity-70`} aria-hidden="true" />
                  {"preview" in project && project.preview ? (
                    <>
                      <div
                        className="absolute inset-0 opacity-[0.16] blur-md saturate-150"
                        style={{
                          backgroundImage: `linear-gradient(90deg, rgba(7,9,15,.95), rgba(7,9,15,.55)), url(${project.preview})`,
                          backgroundSize: "cover",
                          backgroundPosition: "center"
                        }}
                        aria-hidden="true"
                      />
                      <div
                        className="absolute -right-20 -top-20 h-80 w-[34rem] rotate-6 rounded-2xl border border-white/10 opacity-25 shadow-glow"
                        style={{
                          backgroundImage: `linear-gradient(180deg, rgba(7,9,15,.1), rgba(7,9,15,.9)), url(${project.preview})`,
                          backgroundSize: "cover",
                          backgroundPosition: "top center"
                        }}
                        aria-hidden="true"
                      />
                    </>
                  ) : null}
                  <div className="relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                    <div>
                      <div className="mb-5 flex flex-wrap items-center gap-3">
                        <span className="rounded-md border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-teal">
                          {project.status}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-dim">{project.type}</span>
                      </div>
                      <h3 className="font-display text-5xl leading-none text-white md:text-6xl">{project.name}</h3>
                      <p className="mt-6 text-base leading-8 text-muted">{project.summary}</p>
                      <p className="mt-5 border-l border-teal/40 pl-4 font-serif text-xl italic leading-8 text-text">
                        {project.impact}
                      </p>
                      {"href" in project && project.href ? (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-6 inline-flex rounded-md border border-white/15 bg-white/5 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-text transition hover:border-teal/40 hover:bg-teal/10 hover:text-teal"
                        >
                          Visit Live System
                        </a>
                      ) : null}
                      <div className="mt-7 flex flex-wrap gap-2">
                        {project.stack.map((item) => (
                          <span key={item} className="rounded-md border border-white/10 bg-obsidian/50 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-obsidian/45 p-4 md:p-6">
                      {"preview" in project && project.preview ? (
                        <div
                          className="mb-5 aspect-[16/9] overflow-hidden rounded-lg border border-white/10 bg-cover bg-top shadow-2xl"
                          style={{ backgroundImage: `url(${project.preview})` }}
                          role="img"
                          aria-label={`${project.name} website preview`}
                        />
                      ) : null}
                      <div className="mb-5 flex items-center justify-between">
                        <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-dim">Architecture Flow</span>
                        <span className="size-2 rounded-full bg-teal shadow-[0_0_16px_rgba(0,201,177,.7)]" />
                      </div>
                      <ArchitectureFlow nodes={project.architecture} accent={project.color as "teal" | "amber" | "violet" | "sky"} />
                    </div>
                  </div>
                </article>
              </Reveal>
            </MagneticCard>
          ))}
        </div>
      </div>
    </section>
  );
}
