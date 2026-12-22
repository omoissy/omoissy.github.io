"use client";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";

const links = [{ label: "Demos", href: "#demos" }, ...nav];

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
    <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span aria-hidden className="grid h-9 w-9 place-items-center rounded-lg bg-teal text-[14px] font-bold text-white">{site.initials}</span>
          <span className="leading-tight">
            <span className="block text-[17px]">{site.name}</span>
            <span className="block font-mono text-[13px] font-normal text-muted">{site.title}</span>
          </span>
        </a>
        <div className="hidden items-center gap-1 min-[900px]:flex">
          {links.map((n) => (
            <a key={n.href} href={n.href} className="rounded-md px-3.5 py-1.5 text-[15px] text-ink hover:bg-tag">{n.label}</a>
          ))}
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-md border border-line px-3 py-1.5 text-[15px] min-[900px]:hidden"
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
        <div id="mobile-menu" className="border-t border-line bg-white px-5 pb-4 pt-1 min-[900px]:hidden">
          <ul className="flex flex-col">
            {links.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={() => setOpen(false)} className="block border-b border-line py-3 text-[17px]">{n.label}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
