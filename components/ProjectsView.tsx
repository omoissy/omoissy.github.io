"use client";
import { createContext, useContext, useRef, useState } from "react";
import { roles, type Project, type RoleId } from "@/content/site";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";

type Lens = "all" | RoleId;
const LensContext = createContext<{ lens: Lens; setLens: (l: Lens) => void }>({ lens: "all", setLens: () => {} });
const LABEL: Record<RoleId, string> = Object.fromEntries(roles.filter((r) => r.id !== "all").map((r) => [r.id, r.label])) as Record<RoleId, string>;

export function LensProvider({ children }: { children: React.ReactNode }) {
  const [lens, setLens] = useState<Lens>("all");
  return <LensContext.Provider value={{ lens, setLens }}>{children}</LensContext.Provider>;
}

export function RoleSwitcher() {
  const { lens, setLens } = useContext(LensContext);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = roles.find((r) => r.id === lens)!;

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let j: number | null = null;
    if (e.key === "ArrowRight") j = (i + 1) % roles.length;
    else if (e.key === "ArrowLeft") j = (i - 1 + roles.length) % roles.length;
    else if (e.key === "Home") j = 0;
    else if (e.key === "End") j = roles.length - 1;
    if (j === null) return;
    e.preventDefault();
    setLens(roles[j].id);
    const el = refs.current[j];
    el?.focus();
    el?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  return (
    <div className="mb-10 rounded-2xl border border-line bg-paper p-4 sm:p-5">
      <div className="flex flex-col gap-3 min-[900px]:flex-row min-[900px]:items-center">
        <p id="lens-label" className="shrink-0 text-[15px] font-semibold text-muted">Pick a lens</p>
        <div
          role="tablist"
          aria-labelledby="lens-label"
          className="-mx-1 flex gap-2 overflow-x-auto px-1 py-1 [scrollbar-width:thin] min-[900px]:flex-wrap min-[900px]:overflow-visible"
        >
          {roles.map((r, i) => {
            const on = r.id === lens;
            return (
              <button
                key={r.id}
                ref={(el) => { refs.current[i] = el; }}
                type="button"
                role="tab"
                id={"lens-" + r.id}
                aria-selected={on}
                aria-controls="lens-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setLens(r.id)}
                onKeyDown={(e) => onKey(e, i)}
                className={"shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[15px] font-medium transition " + (on ? "border-teal bg-teal text-white" : "border-line bg-white text-ink hover:border-teal")}
              >
                {r.label}
              </button>
            );
          })}
        </div>
      </div>
      <div role="tabpanel" id="lens-panel" aria-labelledby={"lens-" + lens} tabIndex={0} aria-live="polite" className="mt-3 text-[17px]">
        {active.summary}
      </div>
    </div>
  );
}

export function ProjectGrid({ projects, numbered = false }: { projects: Project[]; numbered?: boolean }) {
  const { lens } = useContext(LensContext);
  const fits = (p: Project) => lens !== "all" && p.roles.includes(lens);
  const ordered = lens === "all" ? projects : [...projects.filter(fits), ...projects.filter((p) => !fits(p))];
  return (
    <div key={lens} className="grid gap-8 md:grid-cols-2">
      {ordered.map((p, i) => (
        <Reveal key={p.id} className="relative" delay={(i % 2) * 0.07}>
          <ProjectCard
            p={p}
            n={numbered ? i + 1 : undefined}
            fit={fits(p) ? LABEL[lens as RoleId] : undefined}
          />
        </Reveal>
      ))}
    </div>
  );
}

export function GithubLinks({ items }: { items: { title: string; blurb: string; href: string; roles: RoleId[] }[] }) {
  const { lens } = useContext(LensContext);
  const fits = (g: { roles: RoleId[] }) => lens !== "all" && g.roles.includes(lens);
  const ordered = lens === "all" ? items : [...items.filter(fits), ...items.filter((g) => !fits(g))];
  return (
    <ul className="mt-3 grid gap-4 md:grid-cols-2">
      {ordered.map((g) => (
        <li key={g.href}>
          <a href={g.href} target="_blank" rel="noreferrer" className={"block rounded-lg border bg-paper p-4 hover:border-teal " + (fits(g) ? "border-teal ring-2 ring-teal/40" : "border-line")}>
            <span className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-teal">{g.title} ↗</span>
              {fits(g) && <span className="rounded-full bg-teal px-2.5 py-0.5 text-[13px] font-semibold text-white">Fits {LABEL[lens as RoleId]}</span>}
            </span>
            <span className="mt-1 block text-[15px] text-muted">{g.blurb}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
