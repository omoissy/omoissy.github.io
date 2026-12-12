"use client";
import { useState } from "react";
import { lab } from "@/content/site";

export function LabEmbed() {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="mt-8 rounded-xl border border-line bg-card p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h3 className="text-[22px] font-bold">{lab.title}</h3>
          <p className="mt-1 text-muted">{lab.blurb}</p>
        </div>
        {!loaded && (
          <button type="button" onClick={() => setLoaded(true)} className="rounded-md bg-teal px-4 py-2 font-semibold text-white hover:bg-teal-dark">
            Load the lab
          </button>
        )}
      </div>
      {loaded && (
        <iframe src={lab.src} title={lab.title} loading="lazy" className="mt-5 h-[640px] w-full rounded-lg border border-line" />
      )}
    </div>
  );
}
