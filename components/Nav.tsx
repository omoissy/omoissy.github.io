"use client";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { withBase } from "@/lib/paths";

export function Nav() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 900 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("resize", onResize); };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-teal-dark/95 text-white backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span aria-hidden className="grid h-8 w-8 place-items-center rounded-md bg-mist text-[13px] font-bold text-teal-dark">{site.initials}</span>
          <span className="text-[17px]">{site.name}</span>
        </a>
        <div className="hidden items-center gap-7 min-[900px]:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-[15px] text-mist hover:text-white">{n.label}</a>
          ))}
          <a href={withBase(site.resumePath)} className="rounded-md bg-mist px-3.5 py-1.5 text-[15px] font-semibold text-teal-dark hover:bg-white">Resume</a>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-md border border-white/30 px-3 py-1.5 text-[15px] min-[900px]:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M4 4l10 10M14 4L4 14" /> : <path d="M2 5h14M2 9h14M2 13h14" />}
          </svg>
          Menu
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-white/10 bg-teal-dark px-5 pb-5 pt-2 min-[900px]:hidden">
          <ul className="flex flex-col">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="block border-b border-white/10 py-3 text-[17px] text-mist">{n.label}</a>
              </li>
            ))}
          </ul>
          <a href={withBase(site.resumePath)} className="mt-4 block rounded-md bg-mist py-2.5 text-center font-semibold text-teal-dark">Resume (PDF)</a>
        </div>
      )}
    </header>
  );
}
