"use client";
import { motion, useReducedMotion } from "framer-motion";
import { architecture } from "@/content/site";

// Draws once: columns rise in left to right, connectors grow between them. About 1.2s in total.
export function ArchStrip() {
  const reduce = useReducedMotion();
  const col = (i: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { delay: i * 0.22, duration: 0.35, ease: "easeOut" as const } };
  const link = (i: number) =>
    reduce ? {} : { initial: { opacity: 0, scale: 0 }, animate: { opacity: 1, scale: 1 }, transition: { delay: 0.18 + i * 0.22, duration: 0.3, ease: "easeOut" as const } };

  return (
    <section aria-label="Architecture" className="mx-auto max-w-6xl px-5 py-10 sm:px-8 min-[900px]:py-14">
      <figure className="arch overflow-hidden rounded-2xl bg-[#10242a] p-5 shadow-xl sm:p-7">
        <figcaption className="font-mono text-[13px] uppercase tracking-wider text-[#9fd8dd]">{architecture.title}</figcaption>
        <div className="mt-5 flex flex-col items-stretch gap-0 min-[900px]:flex-row">
          {architecture.columns.map((c, i) => (
            <div key={c.kind} className="flex flex-col items-stretch min-[900px]:contents">
              <motion.div className="min-w-0 flex-1" {...col(i)}>
                <p className="mb-2 font-mono text-[13px] uppercase tracking-wider text-[#9fd8dd]">{c.kind}</p>
                <ul className="flex flex-col gap-2">
                  {c.nodes.map((n) => (
                    <li key={n.name} className="rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2">
                      <span className="block text-[15px] font-semibold leading-snug text-white">{n.name}</span>
                      <span className="block font-mono text-[13px] leading-snug text-[#cfe9eb]">{n.sub}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
              {i < architecture.columns.length - 1 && (
                <motion.div aria-hidden className="flex items-center justify-center py-3 min-[900px]:px-3 min-[900px]:py-0 min-[900px]:pt-7" {...link(i)}>
                  <svg viewBox="0 0 28 28" className="h-6 w-6 rotate-90 text-amber min-[900px]:rotate-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 14h20M16 7l7 7-7 7" />
                  </svg>
                </motion.div>
              )}
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-[15px] text-[#e6f5f6]">{architecture.caption}</p>
      </figure>
    </section>
  );
}
