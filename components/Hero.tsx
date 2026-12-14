import { hero, site } from "@/content/site";

export function Hero() {
  return (
    <section id="top" className="grid-bg border-b border-line">
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-12 sm:px-8 min-[900px]:pb-14 min-[900px]:pt-16">
        <p style={{ "--d": 0 } as React.CSSProperties} className="hero-in inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 font-mono text-[13px] uppercase tracking-wide text-teal">
          <span aria-hidden className="h-2 w-2 rounded-full bg-teal" />
          {site.title}
        </p>
        <h1 className="mt-5 text-[40px] font-bold leading-[1.05] tracking-tight min-[900px]:text-[64px]">{site.name}</h1>
        <p style={{ "--d": 1 } as React.CSSProperties} className="hero-in mt-5 max-w-3xl text-[19px] leading-relaxed text-muted">{hero.valueStatement}</p>
        <ul style={{ "--d": 2 } as React.CSSProperties} className="hero-in mt-8 grid max-w-3xl gap-3 sm:grid-cols-3" aria-label="Highlights">
          {hero.chips.map((c) => (
            <li key={c.value} className="rounded-xl border border-line bg-white px-4 py-3">
              <span className="block text-[28px] font-bold leading-tight text-teal">{c.value}</span>
              <span className="text-[15px] text-muted">{c.label}</span>
            </li>
          ))}
        </ul>
        <div style={{ "--d": 3 } as React.CSSProperties} className="hero-in mt-8 flex flex-wrap gap-3">
          <a href="#work" className="rounded-full bg-teal px-6 py-2.5 font-semibold text-white hover:bg-teal-dark">View projects</a>
          {site.email ? (
            <a href={"mailto:" + site.email} className="rounded-full border border-teal px-6 py-2.5 font-semibold text-teal hover:bg-tag">Email</a>
          ) : null}
          <a href={site.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-teal px-6 py-2.5 font-semibold text-teal hover:bg-tag">LinkedIn</a>
        </div>
      </div>
    </section>
  );
}
