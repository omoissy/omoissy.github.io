import type { Project } from "@/content/site";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectCard({ p, compact = false }: { p: Project; compact?: boolean }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card shadow-sm">
      <div className="aspect-[16/10] w-full border-b border-line bg-[#f1f5f4]">
        <ProjectVisual id={p.visual} alt={p.visualAlt} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[13px] font-medium uppercase tracking-wide text-muted">{p.context}</p>
        <h3 className={`mt-1 font-bold leading-snug ${compact ? "text-[20px]" : "text-[22px]"}`}>{p.title}</h3>
        <p className="mt-3 font-medium">{p.problem}</p>
        <p className="mt-2 text-muted">{p.did}</p>
        <div className="mt-4 rounded-lg bg-paper px-4 py-3">
          <span className="block text-[26px] font-bold leading-tight text-teal">{p.result.value}</span>
          <span className="text-[15px] text-muted">{p.result.label}</span>
        </div>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Stack">
          {p.stack.map((s) => (
            <li key={s} className="rounded bg-tag px-2 py-0.5 font-mono text-[13px] text-tag-ink">{s}</li>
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
            <span className="font-normal text-muted">{p.id === "sae-mas" ? "Research in progress" : "Professional work, no public code"}</span>
          )}
        </div>
      </div>
    </article>
  );
}
