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
    <section className="grid gap-5 border-t border-line py-12 first:border-t-0 md:grid-cols-[14rem_1fr] md:gap-12">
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

/** Sections with nothing to show yet, listed together in one placeholder. */
function missingSections(project: Project) {
  const sections: [string, boolean][] = [
    ["challenge", !project.challenge],
    ["design decisions", !project.designDecisions.length],
    ["process", !project.process.length],
    ["solution", !project.solution],
    ["live experience link", !project.liveUrl],
    ["video demonstration", !project.video],
    ["images", !project.images.length],
  ];
  return sections.filter(([, missing]) => missing).map(([name]) => name);
}

export function CaseStudy({ project }: { project: Project }) {
  const pathway = getPathway(project.pathway);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const missing = missingSections(project);
  const [cover, ...gallery] = project.images;

  return (
    <article>
      <header className="bg-ink text-white">
        <div className="shell py-14 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="min-w-0">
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
              <h1 className="mt-5 text-[clamp(2.4rem,5vw,3.75rem)] wrap-anywhere">
                {project.title}
              </h1>
              <p className="mt-5 max-w-xl text-xl">{project.summary}</p>
              {project.liveUrl && (
                <div className="mt-8">
                  <ButtonLink href={project.liveUrl}>
                    {project.liveLabel}
                  </ButtonLink>
                </div>
              )}
            </div>
            {cover && (
              <Image
                {...cover}
                alt={cover.alt}
                priority
                sizes="(min-width: 1024px) 560px, 90vw"
                className="h-auto w-full rounded-3xl"
              />
            )}
          </div>
          <dl className="mt-14 grid gap-8 border-t border-white/25 pt-8 text-base sm:grid-cols-3">
            <Fact label="Audience" value={project.audience} />
            <Fact label="My role" value={project.role} />
            <Fact label="Tools" value={project.tools.join(", ")} />
          </dl>
        </div>
      </header>

      <div className="shell py-10">
        {project.challenge && (
          <Row title="Challenge">
            <p className="text-xl">{project.challenge}</p>
          </Row>
        )}
        {project.solution && (
          <Row title="Solution">
            <p className="mb-6 text-xl last:mb-0">{project.solution}</p>
            {project.learnersDo.length > 0 && (
              <Disclosure title="What learners do">
                <ol className="list-decimal space-y-2 pl-6 marker:font-semibold">
                  {project.learnersDo.map((action) => (
                    <li key={action}>{action}</li>
                  ))}
                </ol>
              </Disclosure>
            )}
          </Row>
        )}
        {project.video && (
          <Row title="Video demonstration">
            <VideoFrame
              video={project.video}
              title={`${project.title}: video demonstration`}
              note=""
              className="aspect-video"
            />
          </Row>
        )}
        {project.designDecisions.length > 0 && (
          <Row title="Design decisions">
            {project.designDecisions.map(({ decision, reason }) => (
              <Disclosure key={decision} title={decision}>
                <p>{reason}</p>
              </Disclosure>
            ))}
          </Row>
        )}
        {project.process.length > 0 && (
          <Row title="Process">
            {project.process.map(({ stage, detail }) => (
              <Disclosure key={stage} title={stage}>
                <p>{detail}</p>
              </Disclosure>
            ))}
          </Row>
        )}
        {gallery.length > 0 && (
          <Row title="Images">
            <div className="space-y-6">
              {gallery.map((image) => (
                <Image
                  key={image.src}
                  {...image}
                  alt={image.alt}
                  sizes="(min-width: 768px) 672px, 90vw"
                  className="h-auto w-full rounded-2xl"
                />
              ))}
            </div>
          </Row>
        )}
        {project.note && (
          <Row title="Note">
            <p className="text-base">{project.note}</p>
          </Row>
        )}
        {missing.length > 0 && (
          <Row title="Coming next">
            <Placeholder>{missing.join(", ")}.</Placeholder>
          </Row>
        )}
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
