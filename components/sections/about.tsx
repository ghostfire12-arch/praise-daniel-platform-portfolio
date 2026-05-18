import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";

const timeline = [
  ["01", "Requirement translation", "Client brief becomes roles, data models, workflows, screens, integrations, and deployment assumptions."],
  ["02", "Architecture map", "The file tree, API boundaries, database schema, and admin flow are planned before the interface gets decorative."],
  ["03", "Production build", "The system is built in pragmatic layers: public surface, admin control, backend logic, database operations, and integration points."],
  ["04", "Recovery mindset", "Debugging is treated as engineering archaeology: isolate the failing layer, prove the cause, patch surgically, and document the fix."]
];

export function About() {
  return (
    <section id="about" className="border-y border-white/10 bg-obsidian px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About Praise"
          title="A builder shaped by real systems, not perfect labs."
          copy="The identity is strongest where technical judgment meets operating reality: SMEs, ministries, clinics, media teams, and founders who need software that survives ordinary hosting, changing requirements, and real users."
        />

        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <Reveal>
            <div className="premium-border rounded-2xl bg-panel2/70 p-8">
              <p className="font-serif text-3xl italic leading-tight text-white md:text-4xl">
                “Clients come when they need something built that cannot be bought.”
              </p>
              <p className="mt-8 text-base leading-8 text-muted">
                Praise Daniel builds complete digital operating systems: streaming platforms, quality-control workflows,
                ministry distribution tools, medical admin backends, commerce flows, and AI-enhanced PHP systems.
                The brand is not about chasing trendy complexity. It is about owning the architecture from first table
                to final deployment.
              </p>
            </div>
          </Reveal>

          <div className="space-y-4">
            {timeline.map(([num, title, copy], index) => (
              <Reveal key={title} delay={index * 0.06}>
                <div className="grid gap-4 rounded-xl border border-white/10 bg-white/[0.035] p-5 md:grid-cols-[4rem_1fr]">
                  <div className="font-display text-4xl leading-none text-teal">{num}</div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-muted">{copy}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
