"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["Intro", "#intro"],
  ["About", "#about"],
  ["Works", "#works"],
  ["Services", "#services"],
  ["Contact", "#contact"]
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          solid && !open ? "bg-paper/90 text-ink shadow-[0_1px_0_#e2e6e1] backdrop-blur" : "text-white"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
          <a href="#intro" className="font-display text-2xl tracking-tight">
            Praise Daniel
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(true)}
            className="flex items-center gap-3 text-sm font-medium uppercase tracking-[0.2em]"
          >
            Menu
            <Menu className="size-6" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        className={`on-dark fixed inset-0 z-50 bg-ink text-white transition-all duration-500 ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-4 opacity-0"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
          <span className="font-display text-2xl tracking-tight">Praise Daniel</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 text-sm font-medium uppercase tracking-[0.2em]"
          >
            Close
            <X className="size-6" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Main" className="mx-auto flex max-w-7xl flex-col gap-2 px-6 pt-10 md:px-10 md:pt-16">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className="font-display text-5xl leading-tight transition-colors hover:text-glow md:text-7xl"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
