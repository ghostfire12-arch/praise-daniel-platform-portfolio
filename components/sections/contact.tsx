import { Reveal } from "@/components/ui/motion";
import { profile } from "@/data/profile";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/10 px-5 py-24 md:px-8 md:py-32">
      <div className="absolute inset-0 grid-mask opacity-35" aria-hidden="true" />
      <div className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-5xl text-center">
        <Reveal>
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.32em] text-teal">Start A Serious Build</p>
          <h2 className="font-display text-6xl leading-none text-white md:text-8xl">
            Need a platform,
            <br />
            not another template?
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-muted">
            Bring the workflow, the broken backend, the media operation, or the AI feature idea. The first conversation is about architecture, business risk, and what the system must make possible.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="rounded-md bg-teal px-6 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-obsidian transition hover:bg-white">
              Email Praise
            </a>
            <a href={`tel:${profile.phone}`} className="rounded-md border border-teal/30 bg-teal/10 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-teal transition hover:border-teal hover:bg-teal hover:text-obsidian">
              Call / WhatsApp
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="rounded-md border border-white/15 bg-white/5 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-text transition hover:border-sky/40 hover:bg-sky/10 hover:text-sky">
              GitHub
            </a>
            <a href="#work" className="rounded-md border border-white/15 bg-white/5 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-text transition hover:border-amber/40 hover:bg-amber/10 hover:text-amber">
              Review Work
            </a>
          </div>
        </Reveal>

        <Reveal className="mx-auto mt-12 grid max-w-3xl gap-3 rounded-xl border border-white/10 bg-white/[0.035] p-5 text-left md:grid-cols-3">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-dim">Email</div>
            <a href={`mailto:${profile.email}`} className="mt-2 block text-sm text-text transition hover:text-teal">
              {profile.email}
            </a>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-dim">Phone</div>
            <a href={`tel:${profile.phone}`} className="mt-2 block text-sm text-text transition hover:text-teal">
              {profile.phone}
            </a>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-dim">GitHub</div>
            <a href={profile.github} target="_blank" rel="noreferrer" className="mt-2 block text-sm text-text transition hover:text-teal">
              github.com/ghostfire12-arch
            </a>
          </div>
        </Reveal>

        <Reveal className="mt-20 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-dim md:flex-row">
            <span>© 2026 Praise Daniel</span>
            <span>Full-Stack Platform Engineer · Nigeria / Remote</span>
            <span>Platforms, Not Pages</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
