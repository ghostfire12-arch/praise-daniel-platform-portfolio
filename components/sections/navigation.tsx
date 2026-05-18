"use client";

import { motion } from "framer-motion";

const links = [
  ["Work", "#work"],
  ["Systems", "#systems"],
  ["Services", "#services"],
  ["About", "#about"],
  ["Contact", "#contact"]
];

export function Navigation() {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-obsidian/70 backdrop-blur-2xl"
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#" className="flex items-center gap-3" aria-label="Praise Daniel home">
          <span className="grid size-9 place-items-center rounded-md border border-teal/35 bg-teal/10 font-display text-2xl text-teal">
            PD
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.28em] text-muted sm:block">
            Platform Engineer
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="font-mono text-[11px] uppercase tracking-[0.22em] text-dim transition hover:text-teal">
              {label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="rounded-md border border-white/15 bg-white/5 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-text transition hover:border-teal/45 hover:bg-teal/10 hover:text-teal"
        >
          Start Build
        </a>
      </nav>
    </motion.header>
  );
}
