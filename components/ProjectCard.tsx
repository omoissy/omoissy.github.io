import type { Project } from "@/content/site";
import { ProjectVisual } from "./ProjectVisual";
import { VisualReveal } from "./VisualReveal";

export function ProjectCard({ p, n, fit, }: { p: Project; n?: number; fit?: string }) {
  return (
    <article id={p.id} className={"card-lift flex h-full scroll-mt-24 flex-col overflow-hidden rounded-xl border bg-card " + (fit ? "border-teal ring-2 ring-teal/40 shadow-md" : "border-line shadow-sm")}>
      <div className="aspect-[16/10] w-full border-b border-line bg-[#f1f5f4]">
        <VisualReveal><ProjectVisual id={p.visual} alt={p.visualAlt} /></VisualReveal>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3">
          {n !== undefined && <span className="font-mono text-[15px] font-bold text-teal">{String(n).padStart(2, "0")}</span>}
          <p className="text-[13px] font-medium uppercase tracking-wide text-muted">{p.category}</p>
          {fit && <span className="ml-auto shrink-0 whitespace-nowrap rounded-full bg-teal px-2.5 py-0.5 text-[13px] font-semibold text-white">Fits {fit}</span>}
        </div>
        <h3 className="mt-1 text-[22px] font-bold leading-snug">{p.title}</h3>
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Stack">
          {p.stack.map((s) => (
            <li key={s} className="rounded bg-tag px-2 py-0.5 font-mono text-[13px] text-tag-ink">{s}</li>
          ))}
        </ul>
        <p className="mt-4">{p.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Outcomes">
          {p.badges.map((b) => (
            <li key={b} className="rounded-full border border-teal/30 bg-[#eaf4f4] px-3 py-1 text-[14px] font-semibold text-teal-dark">{b}</li>
          ))}
        </ul>
        <div className="mt-auto flex gap-4 pt-5 text-[15px] font-semibold">
          {p.links.length ? (
            p.links.map((l) => (
              <a key={l.href} href={l.href} className="text-teal underline-offset-4 hover:underline" target="_blank" rel="noreferrer">
                {l.label} <span aria-hidden>↗</span>
              </a>
            ))
          ) : (
            <span className="font-normal text-muted">{p.note}</span>
          )}
        </div>
      </div>
    </article>
  );
}
