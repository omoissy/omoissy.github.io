import { Reveal } from "./Reveal";

export function Section({ id, title, intro, children, className = "" }: { id?: string; title: string; intro?: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 ${className}`}>
      <Reveal>
      <h2 className="text-[27px] font-bold leading-tight tracking-tight min-[900px]:text-[34px]">{title}</h2>
      {intro && <p className="mt-3 max-w-2xl text-muted">{intro}</p>}
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  );
}
