import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/data/profile";

export function Testimonials() {
  return (
    <section className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Client Signal"
          title="Designed for trust before the first call."
          copy="These placeholders are ready for real client quotes. The tone is operational, specific, and aligned with platform work rather than generic praise."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.role} delay={index * 0.08}>
              <figure className="glass h-full rounded-xl p-7">
                <blockquote className="font-serif text-2xl italic leading-9 text-white">“{testimonial.quote}”</blockquote>
                <figcaption className="mt-8 border-t border-white/10 pt-5">
                  <div className="text-sm font-semibold text-text">{testimonial.name}</div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-dim">{testimonial.role}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
