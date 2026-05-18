import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { capabilities, stackGroups } from "@/data/profile";

export function Skills() {
  return (
    <section id="systems" className="relative border-y border-white/10 bg-ink/50 px-5 py-24 md:px-8 md:py-32">
      <div className="absolute inset-0 grid-mask opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Technical Systems"
          title="The stack is pragmatic. The architecture is the premium."
          copy="The strongest value is not a tool list. It is the ability to design complete operating surfaces for real organizations, then ship them inside real constraints."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability, index) => (
            <Reveal key={capability.title} delay={index * 0.05}>
              <article className="h-full rounded-xl border border-white/10 bg-obsidian/70 p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold text-white">{capability.title}</h3>
                  <span className="rounded-md border border-teal/25 bg-teal/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-teal">
                    {capability.level}
                  </span>
                </div>
                <div className="my-5 h-1 overflow-hidden rounded-full bg-white/5">
                  <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-teal via-sky to-amber" />
                </div>
                <p className="text-sm leading-7 text-muted">{capability.copy}</p>
                <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-dim">{capability.signal}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-4">
          {stackGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.06}>
              <div className="rounded-xl border border-white/10 bg-panel2/70 p-6">
                <h3 className="mb-5 font-mono text-[11px] uppercase tracking-[0.25em] text-teal">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="rounded-md bg-white/[0.055] px-3 py-1.5 text-xs text-muted">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
