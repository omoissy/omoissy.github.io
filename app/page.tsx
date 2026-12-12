import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { ProjectCard } from "@/components/ProjectCard";
import { LabEmbed } from "@/components/LabEmbed";
import { alsoOnGithub, contact, education, experience, flagship, moreProjects, publication, site, skills } from "@/content/site";
import { withBase } from "@/lib/paths";

export default function Page() {
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:p-2">Skip to work</a>
      <Nav />
      <main>
        <Hero />

        <Section id="work" title="Selected work" intro="Four projects, each with the one result that matters most.">
          <div className="grid gap-8 md:grid-cols-2">
            {flagship.map((p) => <ProjectCard key={p.id} p={p} />)}
          </div>
        </Section>

        <div className="border-y border-line bg-card">
          <Section id="experience" title="Experience" intro="Data science roles since 2020, and an M.S. in Data Science finishing December 2026.">
            <ol className="space-y-10">
              {experience.map((e) => (
                <li key={e.company} className="grid gap-2 md:grid-cols-[220px_1fr] md:gap-8">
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
              <div className="rounded-xl border border-line p-6">
                <h3 className="text-[20px] font-bold">Education</h3>
                <ul className="mt-3 space-y-3">
                  {education.map((ed) => (
                    <li key={ed.school}><span className="font-semibold">{ed.degree}</span>, {ed.school}<br /><span className="text-muted">{ed.detail}</span></li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-line p-6">
                <h3 className="text-[20px] font-bold">Publication</h3>
                <p className="mt-3">{publication}</p>
              </div>
            </div>
          </Section>
        </div>

        <Section id="more" title="More projects" intro="Open-source builds, graduate research and more work from my professional roles.">
          <div className="grid gap-8 md:grid-cols-2">
            {moreProjects.map((p) => <ProjectCard key={p.id} p={p} compact />)}
          </div>
          <LabEmbed />
          <div className="mt-8">
            <h3 className="text-[15px] font-semibold uppercase tracking-wide text-muted">Also on GitHub</h3>
            <ul className="mt-3 grid gap-4 md:grid-cols-2">
              {alsoOnGithub.map((g) => (
                <li key={g.href}>
                  <a href={g.href} target="_blank" rel="noreferrer" className="block rounded-lg border border-line bg-card p-4 hover:border-teal">
                    <span className="font-semibold text-teal">{g.title} ↗</span>
                    <span className="mt-1 block text-[15px] text-muted">{g.blurb}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <div className="border-y border-line bg-card">
          <Section id="skills" title="Skills and tools">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {skills.map((s) => (
                <div key={s.group}>
                  <h3 className="text-[18px] font-bold">{s.group}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {s.items.map((i) => <li key={i} className="rounded bg-tag px-2 py-0.5 text-[14px] text-tag-ink">{i}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </Section>
        </div>

        <Section id="contact" title={contact.heading} intro={contact.blurb}>
          <div className="flex flex-wrap gap-3">
            {site.email ? (
              <a href={`mailto:${site.email}`} className="rounded-md bg-teal px-5 py-2.5 font-semibold text-white hover:bg-teal-dark">Email {site.email}</a>
            ) : null}
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="rounded-md border border-teal px-5 py-2.5 font-semibold text-teal hover:bg-tag">LinkedIn</a>
            <a href={site.github} target="_blank" rel="noreferrer" className="rounded-md border border-teal px-5 py-2.5 font-semibold text-teal hover:bg-tag">GitHub</a>
            <a href={withBase(site.resumePath)} className="rounded-md border border-teal px-5 py-2.5 font-semibold text-teal hover:bg-tag">Resume (PDF)</a>
          </div>
        </Section>
      </main>
      <footer className="border-t border-line py-8 text-center text-[15px] text-muted">© 2026 {site.name}</footer>
    </>
  );
}
