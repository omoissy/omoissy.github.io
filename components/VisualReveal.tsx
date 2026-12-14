"use client";
import { useRef } from "react";
import { useInView } from "framer-motion";

// Marks a project diagram once it is on screen so its shapes can fade in one after another (see globals.css).
export function VisualReveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  return (
    <div ref={ref} className="vis h-full w-full" data-in={seen ? "" : undefined}>
      {children}
    </div>
  );
}
