import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { industries } from "@/data/profile";

const pillars = [
  {
    label: "01",
    title: "Backend-Heavy Systems",
    copy: "The work is not brochure sites. It is auth, roles, databases, APIs, dashboards, workflows, media delivery, and deployment realities."
  },
  {
    label: "02",
    title: "Constraint Discipline",
    copy: "Shared hosting and PHP/MySQL are treated as production constraints, not excuses. The result is lightweight software clients can own."
  },
  {
    label: "03",
    title: "Operational Product Thinking",
    copy: "Every build starts with how teams actually work: who uploads, who reviews, who approves, who pays, who sees what, and what breaks at scale."
  }
];

export function Strategy() {
  return (
    <section className="relative border-y border-white/10 px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Positioning Strategy"
          title="Built for organizations that have outgrown templates."
          copy="The portfolio positions Praise as a system builder for clients who need serious workflows but still need pragmatic deployment, cost control, and direct ownership."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 0.08}>
              <article className="glass h-full rounded-xl p-7">
                <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-teal">{pillar.label}</span>
                <h3 className="mt-10 font-display text-4xl leading-none text-white">{pillar.title}</h3>
                <p className="mt-5 text-sm leading-7 text-muted">{pillar.copy}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 rounded-xl border border-white/10 bg-panel2/60 p-5 md:p-7">
          <div className="mb-5 font-mono text-[11px] uppercase tracking-[0.28em] text-dim">Strongest Markets</div>
          <div className="flex flex-wrap gap-3">
            {industries.map((industry) => (
              <span key={industry} className="rounded-md border border-white/10 bg-white/[0.035] px-4 py-2 text-sm text-text">
                {industry}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
