import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { ArchStrip } from "@/components/ArchStrip";
import { Section } from "@/components/Section";
import { ProjectCard } from "@/components/ProjectCard";
import { Problems } from "@/components/Problems";
import { Stack } from "@/components/Stack";
import { MotionRoot } from "@/components/MotionRoot";
import { LabEmbed } from "@/components/LabEmbed";
import { GithubLinks, LensProvider, ProjectGrid, RoleSwitcher } from "@/components/ProjectsView";
import { about, alsoOnGithub, contact, flagship, moreProjects, site } from "@/content/site";

export default function Page() {
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:p-2">Skip to work</a>
      <MotionRoot>
      <Nav />
      <main>
        <LensProvider>
        <Hero />
        <ArchStrip />

        <Section id="work" title="Systems in production" intro="Systems I built and shipped, led by a public project you can try yourself.">
          <RoleSwitcher />
          <ProjectGrid projects={flagship} numbered />
        </Section>

        <div className="border-y border-line bg-card">
          <Section id="problems" title="Problems I love solving">
            <Problems />
          </Section>
        </div>

        <div className="border-y border-line bg-card">
          <Section id="more" title="More projects" intro="Open-source builds, graduate research and more work from my professional roles.">
            <ProjectGrid projects={moreProjects} />
            <LabEmbed />
            <div className="mt-8">
              <h3 className="text-[15px] font-semibold uppercase tracking-wide text-muted">Also on GitHub</h3>
              <GithubLinks items={alsoOnGithub} />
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
              <div className="pt-2">
                <h3 className="text-[15px] font-semibold uppercase tracking-wide text-muted">{about.education.label}</h3>
                <p className="mt-1 font-semibold">{about.education.entry}</p>
                <p className="text-[15px] text-muted">{about.education.detail}</p>
              </div>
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
        </LensProvider>
      </main>
      <footer className="border-t border-line py-8 text-center text-[15px] text-muted">© 2026 {site.name}</footer>
      </MotionRoot>
    </>
  );
}
