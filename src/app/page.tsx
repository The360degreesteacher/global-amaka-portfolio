import { ButtonLink } from "@/components/button-link";
import { Contact } from "@/components/contact";
import { Disclosure } from "@/components/disclosure";
import { PathwayCard } from "@/components/pathway-card";
import { ProcessExplorer } from "@/components/process-explorer";
import { ProjectList } from "@/components/project-card";
import { VideoFrame } from "@/components/video-frame";
import { pathways, projects } from "@/data/projects";
import { about, academy, site } from "@/data/site";

export default function HomePage() {
  return (
    <>
      <section aria-labelledby="hero-title" className="bg-ink text-white">
        <div className="shell grid gap-14 pt-10 pb-20 lg:grid-cols-[1fr_23rem] lg:items-center lg:gap-20 lg:pt-14 lg:pb-24">
          <div>
            <p className="font-display text-2xl leading-tight font-bold uppercase sm:text-3xl">
              {site.name}
            </p>
            <p className="mt-1 text-xl">{site.role}</p>
            <h1
              id="hero-title"
              className="mt-10 text-[clamp(2.6rem,6.2vw,4.75rem)]"
            >
              {site.headline}
            </h1>
            <p className="mt-7 max-w-xl text-xl">{site.supportingLine}</p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/work">Explore My Work</ButtonLink>
              <ButtonLink href="/#process" variant="outline">
                See My Process
              </ButtonLink>
            </div>
          </div>
          <VideoFrame
            video={site.introVideo}
            title="Meet Global Amaka"
            note="Placeholder: introduction video coming soon."
            className="aspect-square sm:aspect-4/3 lg:aspect-4/5"
          />
        </div>
      </section>

      <section aria-labelledby="pathways-title" className="section">
        <div className="shell">
          <h2 id="pathways-title" className="title-lg max-w-2xl">
            Who are you designing for?
          </h2>
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {pathways.map((pathway) => (
              <li key={pathway.slug}>
                <PathwayCard pathway={pathway} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="work-title" className="section bg-blush">
        <div className="shell">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h2 id="work-title" className="title-lg">
              Selected work
            </h2>
            <ButtonLink href="/work" variant="pink-on-light">
              View all work
            </ButtonLink>
          </div>
          <ProjectList layout="row" projects={projects.filter((p) => p.selected)} />
        </div>
      </section>

      <section id="process" aria-labelledby="process-title" className="section">
        <div className="shell">
          <h2 id="process-title" className="title-lg">
            From gap to growth
          </h2>
          <p className="mt-5 mb-12">Five stages. Select one to look inside.</p>
          <ProcessExplorer />
        </div>
      </section>

      <section
        id="academy"
        aria-labelledby="academy-title"
        className="section bg-pink text-white"
      >
        <div className="shell">
          <h2
            id="academy-title"
            className="text-[clamp(2.25rem,8vw,6rem)] wrap-anywhere"
          >
            {academy.name}
          </h2>
          <div className="mt-10 flex flex-wrap items-end justify-between gap-8">
            <p className="text-xl">
              {academy.summary}
              <br />
              <strong className="font-semibold">{academy.role}</strong>
            </p>
            <div className="flex flex-wrap gap-4">
              <ButtonLink href={`/work/${academy.projectSlug}`} variant="white">
                See the project
              </ButtonLink>
              {academy.url && (
                <ButtonLink href={academy.url} variant="outline">
                  Visit the academy
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="about" aria-labelledby="about-title" className="section">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 id="about-title" className="title-lg">
              About Global Amaka
            </h2>
            <p className="mt-6 max-w-md text-xl">{about.statement}</p>
          </div>
          <div>
            {about.disciplines.map(({ title, detail }) => (
              <Disclosure key={title} title={title}>
                <p>{detail}</p>
              </Disclosure>
            ))}
            <div className="mt-10 rounded-2xl bg-blush p-6">
              <h3 className="text-xl">Speaking and consulting</h3>
              <p className="mt-2 text-base">{about.speaking}</p>
            </div>
          </div>
        </div>
      </section>

      <Contact />
    </>
  );
}
