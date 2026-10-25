import { profile, services } from "@/data/profile";

export function Services() {
  return (
    <>
      <section id="services" className="px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-14 max-w-3xl font-display text-4xl leading-tight md:text-6xl">Services.</h2>

          <div className="grid gap-x-16 md:grid-cols-2">
            {services.map((service) => (
              <article key={service.title} className="border-t border-line py-8">
                <div className="flex items-baseline justify-between gap-6">
                  <h3 className="font-display text-2xl leading-tight md:text-3xl">{service.title}</h3>
                  <p className="shrink-0 text-sm font-medium text-accent">{service.price}</p>
                </div>
                <p className="mt-4 max-w-[52ch] text-muted">{service.copy}</p>
                <p className="mt-4 text-sm text-muted">
                  Includes {service.includes.map((item) => item.toLowerCase()).join(", ")}.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="on-dark bg-ink px-6 py-20 text-white md:px-10" aria-label="At a glance">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-10 md:grid-cols-4">
          {profile.metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <dd className="order-1 font-display text-5xl md:text-6xl">{metric.value}</dd>
              <dt className="order-2 mt-2 max-w-[20ch] text-sm uppercase tracking-[0.15em] text-white/65">
                {metric.label}
              </dt>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
