"use client";
import { useEffect, useRef, useState } from "react";
import { liveDemos, liveDemosIntro } from "@/content/site";

// Live demo cards for the public flagship builds, plus one shared preview frame.
// The frame loads a demo only after a click or tap, so the page itself stays light.
// Without JavaScript the cards and their Demo links still work; only the preview
// buttons are hidden (see .js-only in globals.css).
export function LiveDemos() {
  const [open, setOpen] = useState<number | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (open === null) return;
    const el = frameRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
  }, [open]);

  const close = () => {
    const i = open;
    setOpen(null);
    if (i !== null) buttons.current[i]?.focus();
  };

  const current = open === null ? null : liveDemos[open];

  return (
    <section id="demos" aria-labelledby="demos-title" className="mx-auto max-w-6xl px-5 pb-4 pt-12 sm:px-8 min-[900px]:pt-16">
      <h2 id="demos-title" className="text-[27px] font-bold leading-tight tracking-tight min-[900px]:text-[34px]">Live demos</h2>
      <p className="mt-3 max-w-2xl text-muted">{liveDemosIntro}</p>

      <ul className="mt-8 grid gap-5 min-[900px]:grid-cols-3">
        {liveDemos.map((d, i) => {
          const showing = open === i;
          return (
            <li key={d.id} id={d.id} className="card-lift flex scroll-mt-24 flex-col rounded-xl border border-line bg-card p-5 shadow-sm">
              <p className="text-[13px] font-medium uppercase tracking-wide text-muted">{d.area}</p>
              <h3 className="mt-1 text-[21px] font-bold leading-snug">{d.title}</h3>
              <p className="mt-3 text-[16px]">{d.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Evidence">
                {d.evidence.map((e) => (
                  <li key={e} className="rounded-full border border-teal/30 bg-[#eaf4f4] px-3 py-1 text-[14px] font-semibold text-teal-dark">{e}</li>
                ))}
              </ul>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label="Stack">
                {d.stack.map((s) => (
                  <li key={s} className="rounded bg-tag px-2 py-0.5 font-mono text-[13px] text-tag-ink">{s}</li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5 text-[15px] font-semibold">
                <a href={d.demo} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-teal px-4 text-white hover:bg-teal-dark">
                  Open demo <span aria-hidden className="ml-1">↗</span>
                  <span className="sr-only">: {d.title} (opens in a new tab)</span>
                </a>
                <button
                  ref={(el) => { buttons.current[i] = el; }}
                  type="button"
                  className="js-only inline-flex min-h-11 items-center rounded-full border border-teal px-4 text-teal hover:bg-tag"
                  aria-expanded={showing}
                  aria-controls="demo-preview"
                  onClick={() => (showing ? close() : setOpen(i))}
                >
                  {showing ? "Hide preview" : "Preview here"}
                  <span className="sr-only">: {d.title}</span>
                </button>
                <a href={d.code} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-teal underline-offset-4 hover:underline">
                  Code <span aria-hidden className="ml-1">↗</span>
                  <span className="sr-only">: {d.title} (opens in a new tab)</span>
                </a>
              </div>
            </li>
          );
        })}
      </ul>

      <div id="demo-preview" ref={frameRef} className="scroll-mt-24">
        {current && (
          <div className="mt-5 overflow-hidden rounded-xl border border-line bg-card">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
              <p className="font-semibold" aria-live="polite">Preview: {current.title}</p>
              <div className="flex items-center gap-4 text-[15px] font-semibold">
                <a href={current.demo} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-teal underline-offset-4 hover:underline">
                  Open full screen <span aria-hidden className="ml-1">↗</span>
                </a>
                <button type="button" onClick={close} className="inline-flex min-h-11 items-center rounded-md border border-line px-3 hover:border-teal">
                  Close preview
                </button>
              </div>
            </div>
            <iframe
              key={current.demo}
              src={current.demo}
              title={current.title + " live demo"}
              loading="lazy"
              className="block h-[70vh] max-h-[760px] min-h-[480px] w-full bg-white"
            />
          </div>
        )}
      </div>
    </section>
  );
}
