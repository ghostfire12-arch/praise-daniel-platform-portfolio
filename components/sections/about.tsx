import { profile, projects, stackGroups } from "@/data/profile";

const focus = [
  "Full-stack web applications",
  "Backend systems and REST APIs",
  "Ordering and payment workflows",
  "Media and streaming platforms",
  "Mobile apps with Flutter",
  "AI integrations and automation"
];

export function About() {
  return (
    <section id="about" className="px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <h2 className="font-display text-4xl leading-tight md:text-6xl">About me.</h2>

        <div>
          <p className="font-display text-2xl leading-snug md:text-3xl">{profile.summary}</p>
          <p className="mt-8 max-w-[62ch] text-lg leading-8 text-muted">
            I work on systems where software has to solve an actual business problem rather than demonstrate a
            technology: ordering and payments, authentication, administrative dashboards, media platforms and review
            workflows. I like turning complex requirements into simple, reliable software that people can actually
            use.
          </p>

          <div className="mt-16 grid gap-10 border-t border-line pt-10 sm:grid-cols-3">
            <div>
              <h3 className="text-sm font-medium uppercase tracking-[0.2em] text-accent">What I build</h3>
              <ul className="mt-5 space-y-3 text-muted">
                {focus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-medium uppercase tracking-[0.2em] text-accent">Selected systems</h3>
              <ul className="mt-5 space-y-3 text-muted">
                {projects.slice(0, 6).map((project) => (
                  <li key={project.name}>{project.name}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-medium uppercase tracking-[0.2em] text-accent">Skills</h3>
              <ul className="mt-5 space-y-3 text-muted">
                {stackGroups.map((group) => (
                  <li key={group.title}>
                    <span className="font-medium text-ink">{group.title}:</span> {group.items.join(", ")}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
