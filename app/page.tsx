import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { ArchStrip } from "@/components/ArchStrip";
import { Section } from "@/components/Section";
import { ProjectCard } from "@/components/ProjectCard";
import { Problems } from "@/components/Problems";
import { Stack } from "@/components/Stack";
import { LabEmbed } from "@/components/LabEmbed";
import { about, alsoOnGithub, contact, education, experience, flagship, moreProjects, publication, site } from "@/content/site";

export default function Page() {
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:p-2">Skip to work</a>
      <Nav />
      <main>
        <Hero />
        <ArchStrip />

        <Section id="work" title="Systems in production" intro="Systems I built and shipped, led by a public project you can try yourself.">
          <div className="grid gap-8 md:grid-cols-2">
            {flagship.map((p, i) => <ProjectCard key={p.id} p={p} n={i + 1} />)}
          </div>
        </Section>

        <div className="border-y border-line bg-card">
          <Section id="problems" title="Problems I love solving">
            <Problems />
          </Section>
        </div>

        <Section id="experience" title="Experience" intro="Data science roles since 2020, and an M.S. in Data Science finishing December 2026.">
          <ol className="space-y-10">
            {experience.map((e) => (
              <li key={e.company} id={e.id} className="grid scroll-mt-24 gap-2 md:grid-cols-[220px_1fr] md:gap-8">
                <p className="text-[15px] font-medium text-muted">{e.dates}</p>
                <div>
                  <h3 className="text-[20px] font-bold">{e.role} · {e.company}</h3>
                  <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-teal">
                    {e.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-line bg-card p-6">
              <h3 className="text-[20px] font-bold">Education</h3>
              <ul className="mt-3 space-y-3">
                {education.map((ed) => (
                  <li key={ed.school}><span className="font-semibold">{ed.degree}</span>, {ed.school}<br /><span className="text-muted">{ed.detail}</span></li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-line bg-card p-6">
              <h3 className="text-[20px] font-bold">Publication</h3>
              <p className="mt-3">{publication}</p>
            </div>
          </div>
        </Section>

        <div className="border-y border-line bg-card">
          <Section id="more" title="More projects" intro="Open-source builds, graduate research and more work from my professional roles.">
            <div className="grid gap-8 md:grid-cols-2">
              {moreProjects.map((p) => <ProjectCard key={p.id} p={p} />)}
            </div>
            <LabEmbed />
            <div className="mt-8">
              <h3 className="text-[15px] font-semibold uppercase tracking-wide text-muted">Also on GitHub</h3>
              <ul className="mt-3 grid gap-4 md:grid-cols-2">
                {alsoOnGithub.map((g) => (
                  <li key={g.href}>
                    <a href={g.href} target="_blank" rel="noreferrer" className="block rounded-lg border border-line bg-paper p-4 hover:border-teal">
                      <span className="font-semibold text-teal">{g.title} ↗</span>
                      <span className="mt-1 block text-[15px] text-muted">{g.blurb}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Section>
        </div>

        <Section id="stack" title="Stack I reach for" intro="Tap a skill to jump to the project that uses it.">
          <Stack />
        </Section>

        <div className="border-y border-line bg-card">
          <Section id="about" title="About">
            <div className="max-w-2xl space-y-4">
              {about.paragraphs.map((t) => <p key={t}>{t}</p>)}
              <p className="rounded-lg border-2 border-dashed border-amber bg-[#fff8ec] px-4 py-3 font-mono text-[15px] text-[#6b4a07]">{about.placeholder}</p>
            </div>
          </Section>
        </div>

        <Section id="contact" title={contact.heading} intro={contact.blurb}>
          <div className="flex flex-wrap gap-3">
            {site.email ? (
              <a href={"mailto:" + site.email} className="rounded-full bg-teal px-6 py-2.5 font-semibold text-white hover:bg-teal-dark">Email {site.email}</a>
            ) : null}
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-teal px-6 py-2.5 font-semibold text-teal hover:bg-tag">LinkedIn</a>
          </div>
        </Section>
      </main>
      <footer className="border-t border-line py-8 text-center text-[15px] text-muted">© 2026 {site.name}</footer>
    </>
  );
}
