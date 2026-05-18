"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type ArchitectureFlowProps = {
  nodes: string[];
  accent?: "teal" | "amber" | "violet" | "sky";
};

const accents = {
  teal: "border-teal/40 bg-teal/10 text-teal",
  amber: "border-amber/40 bg-amber/10 text-amber",
  violet: "border-violet/40 bg-violet/10 text-violet",
  sky: "border-sky/40 bg-sky/10 text-sky"
};

export function ArchitectureFlow({ nodes, accent = "teal" }: ArchitectureFlowProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {nodes.map((node, index) => (
        <motion.div
          key={node}
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: index * 0.05 }}
          className={cn(
            "relative min-h-20 rounded-md border px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em]",
            accents[accent]
          )}
        >
          <span className="mb-4 block text-[10px] opacity-60">0{index + 1}</span>
          <span className="text-balance">{node}</span>
          {index < nodes.length - 1 ? (
            <span className="absolute -right-3 top-1/2 hidden h-px w-6 bg-white/20 lg:block" aria-hidden="true" />
          ) : null}
        </motion.div>
      ))}
    </div>
  );
}
