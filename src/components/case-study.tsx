import Image from "next/image";
import Link from "next/link";
import { getPathway, projects, type Project } from "@/data/projects";
import { Arrow } from "./arrow";
import { ButtonLink } from "./button-link";
import { Disclosure } from "./disclosure";
import { Placeholder, StatusLabel } from "./placeholder";
import { VideoFrame } from "./video-frame";

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-5 border-t border-line py-12 md:grid-cols-[14rem_1fr] md:gap-12">
      <h2 className="text-2xl">{title}</h2>
      <div className="max-w-2xl min-w-0">{children}</div>
    </section>
  );
}

function Fact({ label, value }: { label: string; value: string | null }) {
  return (
    <div>
      <dt className="font-semibold">{label}</dt>
      <dd className="mt-1">{value || "To be added"}</dd>
    </div>
  );
}

export function CaseStudy({ project }: { project: Project }) {
  const pathway = getPathway(project.pathway);
  const next =
    projects[(projects.indexOf(project) + 1) % projects.length] ?? project;

  return (
    <article>
      <header className="bg-ink text-white">
        <div className="shell py-14 lg:py-20">
          <div className="flex flex-wrap items-center gap-4 text-base">
            {pathway && (
              <Link
                href={`/pathways/${pathway.slug}`}
                className="py-2 underline decoration-pink decoration-3 underline-offset-6 hover:decoration-white"
              >
                {pathway.title}
              </Link>
            )}
            <StatusLabel status={project.status} />
          </div>
          <h1 className="mt-6 max-w-4xl text-[clamp(2.5rem,7vw,5rem)] wrap-anywhere">
            {project.title}
          </h1>
          <p className="mt-6 max-w-xl text-xl">{project.summary}</p>
          {project.liveUrl && (
            <div className="mt-9">
              <ButtonLink href={project.liveUrl}>Open live experience</ButtonLink>
            </div>
          )}
          <dl className="mt-14 grid gap-8 border-t border-white/25 pt-8 text-base sm:grid-cols-3">
            <Fact label="Audience" value={project.audience} />
            <Fact label="My role" value={project.role} />
            <Fact label="Tools" value={project.tools.join(", ")} />
          </dl>
        </div>
      </header>

      <div className="shell py-10">
        <div className="[&>section:first-child]:border-t-0">
          <Row title="Challenge">
            {project.challenge ? (
              <p className="text-xl">{project.challenge}</p>
            ) : (
              <Placeholder>the problem this project set out to solve.</Placeholder>
            )}
          </Row>
          <Row title="Solution">
            {project.solution ? (
              <p>{project.solution}</p>
            ) : (
              <Placeholder>what was made and how learners use it.</Placeholder>
            )}
          </Row>
          <Row title="Design decisions">
            {project.designDecisions.length ? (
              project.designDecisions.map(({ decision, reason }) => (
                <Disclosure key={decision} title={decision}>
                  <p>{reason}</p>
                </Disclosure>
              ))
            ) : (
              <Placeholder>key choices, each with its reason.</Placeholder>
            )}
          </Row>
          <Row title="Process">
            {project.process.length ? (
              project.process.map(({ stage, detail }) => (
                <Disclosure key={stage} title={stage}>
                  <p>{detail}</p>
                </Disclosure>
              ))
            ) : (
              <Placeholder>the stages, from first brief to final version.</Placeholder>
            )}
          </Row>
          {!project.liveUrl && (
            <Row title="Live experience">
              <Placeholder>a link to try it.</Placeholder>
            </Row>
          )}
          <Row title="Video demonstration">
            {project.video ? (
              <VideoFrame
                video={project.video}
                title={`${project.title}: video demonstration`}
                note=""
                className="aspect-video"
              />
            ) : (
              <Placeholder>a short walkthrough.</Placeholder>
            )}
          </Row>
          <Row title="Images">
            {project.images.length ? (
              <div className="space-y-6">
                {project.images.map((image) => (
                  <Image
                    key={image.src}
                    {...image}
                    alt={image.alt}
                    sizes="(min-width: 768px) 672px, 90vw"
                    className="h-auto w-full rounded-2xl"
                  />
                ))}
              </div>
            ) : (
              <Placeholder>screens from the finished work.</Placeholder>
            )}
          </Row>
        </div>
      </div>

      {next !== project && (
        <Link
          href={`/work/${next.slug}`}
          className="group block bg-blush py-14 -outline-offset-8"
        >
          <span className="shell flex items-center justify-between gap-6">
            <span>
              Next project
              <span className="mt-1 block font-display text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
                {next.title}
              </span>
            </span>
            <Arrow className="group-hover:translate-x-1.5" />
          </span>
        </Link>
      )}
    </article>
  );
}
