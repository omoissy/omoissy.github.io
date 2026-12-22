import { alsoOnGithub, flagship, liveDemos, moreProjects } from "@/content/site";

// A compact list of every project on the page, so a visitor can scan the work and jump
// straight to a project or its live demo. Plain links only: it works without JavaScript,
// with a keyboard, and with touch. Built with <details>, which browsers open and close
// natively; phones start collapsed and wider screens start open (see ProjectIndexScript).

type Item = { title: string; href: string; demo?: string; external?: boolean };

const groups: { label: string; items: Item[] }[] = [
  {
    label: "Live demos",
    items: liveDemos.map((d) => ({ title: d.title, href: "#" + d.id, demo: d.demo })),
  },
  {
    label: "Systems in production",
    items: flagship.map((p) => ({ title: p.title, href: "#" + p.id, demo: p.links.find((l) => l.label === "Demo")?.href })),
  },
  {
    label: "More projects",
    items: [
      ...moreProjects.map((p) => ({ title: p.title, href: "#" + p.id, demo: p.links.find((l) => l.label === "Demo")?.href })),
      ...alsoOnGithub
        .filter((g) => !liveDemos.some((d) => d.code === g.href))
        .map((g) => ({ title: g.title, href: g.href, external: true })),
    ],
  },
];

export function ProjectIndex() {
  return (
    <nav aria-label="Project index" className="mx-auto max-w-6xl px-5 pt-10 sm:px-8">
      <details id="project-index" open className="rounded-2xl border border-line bg-card">
        <summary className="flex min-h-12 list-none items-center justify-between gap-3 px-5 py-3 font-semibold [&::-webkit-details-marker]:hidden">
          <span>Jump to a project</span>
          <span aria-hidden className="index-chevron text-teal">▾</span>
        </summary>
        <div className="grid gap-6 border-t border-line px-5 pb-5 pt-4 min-[900px]:grid-cols-[1fr_1.3fr_1.6fr]">
          {groups.map((g) => (
            <div key={g.label}>
              <p className="text-[13px] font-semibold uppercase tracking-wide text-muted">{g.label}</p>
              <ul className="mt-2">
                {g.items.map((it) => (
                  <li key={it.href} className="flex items-center justify-between gap-3 border-b border-line/70 last:border-b-0">
                    <a
                      href={it.href}
                      {...(it.external ? { target: "_blank", rel: "noreferrer" } : {})}
                      className="flex min-h-11 flex-1 items-center py-1.5 text-[15px] font-medium text-ink hover:text-teal hover:underline underline-offset-4"
                    >
                      {it.title}
                      {it.external && <span aria-hidden className="ml-1 text-teal">↗</span>}
                    </a>
                    {it.demo && (
                      <a
                        href={it.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-9 shrink-0 items-center rounded-full border border-teal/40 px-2.5 text-[13px] font-semibold text-teal hover:bg-tag"
                      >
                        Demo <span aria-hidden className="ml-0.5">↗</span>
                        <span className="sr-only">: {it.title} (opens in a new tab)</span>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </details>
      <ProjectIndexScript />
    </nav>
  );
}

// Runs while the HTML is parsed, before the index is painted, so phones start with the
// list collapsed without a layout jump. Marks the document as scripted for .js-only.
export function ProjectIndexScript() {
  const js = "(function(){document.documentElement.classList.add('js');var d=document.getElementById('project-index');if(d&&window.matchMedia('(max-width: 899px)').matches){d.removeAttribute('open');}})();";
  return <script dangerouslySetInnerHTML={{ __html: js }} />;
}
