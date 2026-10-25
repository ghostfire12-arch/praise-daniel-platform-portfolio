import { ArrowUp } from "lucide-react";
import { Github } from "@/components/ui/github-icon";
import { profile } from "@/data/profile";

export function Contact() {
  return (
    <footer id="contact" className="px-6 pb-10 pt-24 md:px-10 md:pt-32">
      <div className="mx-auto max-w-7xl">
        <h2 className="max-w-4xl font-display text-4xl leading-tight md:text-7xl">
          Have a project in mind? Let&apos;s talk.
        </h2>
        <p className="mt-8 max-w-[56ch] text-lg leading-8 text-muted">
          Bring the workflow, the broken backend, the media operation or the AI idea. The first conversation is about
          what the system has to do and what could go wrong.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-10 inline-block bg-ink px-8 py-4 text-sm font-medium uppercase tracking-[0.2em] text-white transition hover:bg-accent"
        >
          Message me
        </a>

        <dl className="mt-20 grid gap-10 border-t border-line pt-10 sm:grid-cols-3">
          <div>
            <dt className="text-sm font-medium uppercase tracking-[0.2em] text-accent">Email</dt>
            <dd className="mt-3">
              <a href={`mailto:${profile.email}`} className="underline decoration-line underline-offset-4 hover:text-accent">
                {profile.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium uppercase tracking-[0.2em] text-accent">Phone or WhatsApp</dt>
            <dd className="mt-3">
              <a href={`tel:${profile.phone}`} className="underline decoration-line underline-offset-4 hover:text-accent">
                {profile.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm font-medium uppercase tracking-[0.2em] text-accent">Follow</dt>
            <dd className="mt-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 underline decoration-line underline-offset-4 hover:text-accent"
              >
                <Github className="size-5" />
                github.com/ghostfire12-arch
              </a>
            </dd>
          </div>
        </dl>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-line pt-8 text-sm text-muted md:flex-row md:items-center">
          <p className="leading-6">
            © 2026 {profile.name}. Design based on Hudson by{" "}
            <a href="https://www.styleshout.com" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-ink">
              StyleShout
            </a>
            , distributed by{" "}
            <a href="https://themewagon.com" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-ink">
              ThemeWagon
            </a>
            .
          </p>
          <a href="#intro" className="inline-flex items-center gap-2 font-medium uppercase tracking-[0.2em] text-ink hover:text-accent">
            Back to top
            <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
