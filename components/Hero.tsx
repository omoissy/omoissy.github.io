import { hero, site } from "@/content/site";
import { withBase } from "@/lib/paths";
import { HeroDiagram } from "./HeroDiagram";

export function Hero() {
  return (
    <section id="top" className="bg-gradient-to-br from-teal-dark via-[#0d4a50] to-teal text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-8 min-[900px]:grid-cols-[1.25fr_1fr] min-[900px]:py-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-mist/40 px-3 py-1 text-[14px] text-mist">
            <span aria-hidden className="h-2 w-2 rounded-full bg-amber" />
            {hero.availability}
          </p>
          <h1 className="mt-5 text-[32px] font-bold leading-[1.15] tracking-tight min-[900px]:text-[46px]">{hero.headline}</h1>
          <p className="mt-5 max-w-xl text-[17px] text-mist">{hero.subline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="rounded-md bg-amber px-5 py-2.5 font-semibold text-teal-dark hover:bg-[#f5b85c]">Projects</a>
            <a href={withBase(site.resumePath)} className="rounded-md border border-mist/60 px-5 py-2.5 font-semibold text-white hover:bg-white/10">Resume (PDF)</a>
            {site.email ? (
              <a href={`mailto:${site.email}`} className="rounded-md border border-mist/60 px-5 py-2.5 font-semibold text-white hover:bg-white/10">Email</a>
            ) : null}
          </div>
        </div>
        <div className="mx-auto w-full max-w-md">
          <HeroDiagram />
        </div>
      </div>
    </section>
  );
}
