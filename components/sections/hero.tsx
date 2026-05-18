"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { profile } from "@/data/profile";

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, 180]);
  const opacity = useTransform(scrollY, [0, 620], [1, 0.22]);

  return (
    <section className="relative flex min-h-screen items-end overflow-hidden bg-radial-grid px-5 pb-12 pt-28 md:px-8 md:pb-20">
      <motion.div style={{ y, opacity }} className="absolute inset-0 grid-mask" aria-hidden="true" />
      <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-teal/10 blur-3xl animate-drift" aria-hidden="true" />
      <div className="absolute bottom-10 right-0 h-96 w-96 rounded-full bg-amber/10 blur-3xl" aria-hidden="true" />

      <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[1.12fr_.88fr] lg:items-end">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 inline-flex items-center gap-3 rounded-md border border-teal/30 bg-teal/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.28em] text-teal"
          >
            <span className="size-2 rounded-full bg-teal shadow-[0_0_18px_rgba(0,201,177,.9)]" />
            {profile.availability}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 44, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl font-display text-[5rem] leading-[0.86] text-white sm:text-[7rem] lg:text-[9.6rem]"
          >
            Platforms,
            <br />
            <span className="text-teal">Not Pages.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28 }}
            className="mt-8 max-w-2xl text-lg leading-8 text-muted md:text-xl"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <a href="#work" className="rounded-md bg-teal px-5 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-obsidian transition hover:bg-white">
              View Systems
            </a>
            <a href="#services" className="rounded-md border border-white/15 bg-white/5 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-text transition hover:border-amber/40 hover:bg-amber/10 hover:text-amber">
              Services
            </a>
          </motion.div>
        </div>

        <motion.aside
          initial={{ opacity: 0, x: 38 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="premium-border scanline relative z-10 overflow-hidden rounded-xl bg-ink/72 p-5 shadow-glow backdrop-blur-xl md:p-6"
        >
          <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-teal">System Identity</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">2026</span>
          </div>

          <div className="space-y-5">
            {[
              ["Name", profile.name],
              ["Role", profile.title],
              ["Alias", profile.alias],
              ["Location", `${profile.location} / Remote`],
              ["Primary Mode", "Architecture -> Build -> Deploy -> Recover"]
            ].map(([label, value]) => (
              <div key={label} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-white/5 pb-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-dim">{label}</span>
                <span className="text-sm font-medium text-text">{value}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {profile.metrics.map((metric) => (
              <div key={metric.label} className="rounded-md border border-white/10 bg-white/[0.035] p-4">
                <div className="font-display text-4xl leading-none text-white">{metric.value}</div>
                <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-dim">{metric.label}</div>
              </div>
            ))}
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
