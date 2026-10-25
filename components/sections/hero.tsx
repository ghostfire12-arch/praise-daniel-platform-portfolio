import Image from "next/image";
import { ArrowDown, Mail, Phone } from "lucide-react";
import { Github } from "@/components/ui/github-icon";
import { profile } from "@/data/profile";

const socials = [
  { label: "GitHub", href: profile.github, Icon: Github, external: true },
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail, external: false },
  { label: "Phone", href: `tel:${profile.phone}`, Icon: Phone, external: false }
];

export function Hero() {
  return (
    <section id="intro" className="on-dark relative flex min-h-screen items-end overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 overflow-hidden lg:left-auto lg:w-[58%]">
        <Image
          src="/praise.jpg"
          alt="Portrait of Praise Daniel"
          fill
          priority
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="animate-drift object-cover object-[50%_12%] saturate-[0.85]"
        />
      </div>
      <div className="absolute inset-0 bg-ink/35 lg:hidden" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-transparent lg:hidden" aria-hidden="true" />
      <div
        className="absolute inset-0 hidden bg-gradient-to-r from-ink from-40% via-ink/70 to-transparent lg:block"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-40 text-center md:px-10 md:pb-24 lg:pb-28 lg:text-left">
        <p className="animate-rise text-sm font-medium uppercase tracking-[0.25em] text-glow [animation-delay:150ms]">
          Hello
        </p>
        <h1 className="animate-rise mt-4 max-w-4xl font-display text-5xl leading-[1.08] [animation-delay:300ms] md:text-7xl lg:max-w-[42rem] lg:text-6xl xl:text-7xl">
          I&apos;m {profile.name}, a software engineer based in {profile.location}.
        </h1>

        <div className="animate-rise mt-10 flex flex-col gap-4 [animation-delay:500ms] sm:flex-row sm:justify-center lg:justify-start">
          <a
            href="#about"
            className="bg-white px-8 py-4 text-center text-sm font-medium uppercase tracking-[0.2em] text-ink transition hover:bg-glow hover:text-white"
          >
            More about me
          </a>
          <a
            href="#contact"
            className="border border-white/70 px-8 py-4 text-center text-sm font-medium uppercase tracking-[0.2em] transition hover:bg-white hover:text-ink"
          >
            Get in touch
          </a>
        </div>

        <ul className="animate-rise mt-10 flex justify-center gap-6 [animation-delay:650ms] lg:justify-start">
          {socials.map(({ label, href, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="text-white/80 transition hover:text-glow"
              >
                <Icon className="size-6" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-6 right-6 z-10 hidden items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-white/80 transition hover:text-white md:flex"
      >
        Scroll down
        <ArrowDown className="size-4" aria-hidden="true" />
      </a>
    </section>
  );
}
