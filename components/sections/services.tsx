import { Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/profile";

export function Services() {
  return (
    <section id="services" className="px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Commercial Offers"
          title="Services serious clients understand quickly."
          copy="The offers are packaged around outcomes: build the platform, own the media layer, add AI to the system, or recover production when things fail."
        />

        <div className="grid gap-5 lg:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.06}>
              <article className="flex h-full flex-col rounded-xl border border-white/10 bg-panel2/70 p-6 transition hover:border-teal/35 hover:bg-panel2">
                <div className="mb-6 font-mono text-[10px] uppercase tracking-[0.28em] text-dim">Offer 0{index + 1}</div>
                <h3 className="font-display text-4xl leading-none text-white">{service.title}</h3>
                <div className="mt-4 font-mono text-sm text-teal">{service.price}</div>
                <p className="mt-5 text-sm leading-7 text-muted">{service.copy}</p>
                <div className="mt-8 space-y-3">
                  {service.includes.map((item) => (
                    <div key={item} className="flex gap-3 text-sm text-text">
                      <span className="mt-2 h-px w-4 bg-teal" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
