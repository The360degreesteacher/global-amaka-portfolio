import Image from "next/image";
import Link from "next/link";
import { getPathway, projects, type Project } from "@/data/projects";
import { Arrow } from "./arrow";
import { ButtonLink } from "./button-link";
import { Disclosure } from "./disclosure";
import { PathwayMark } from "./pathway-mark";
import { VideoFrame } from "./video-frame";

function Row({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-5 border-t border-line py-12 first:border-t-0 md:grid-cols-[14rem_1fr] md:gap-12">
      <h2 className="text-2xl">{title}</h2>
      <div className="max-w-2xl min-w-0">{children}</div>
    </section>
  );
}

export function CaseStudy({ project }: { project: Project }) {
  const pathway = getPathway(project.pathway);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const [cover, ...gallery] = project.images;
  const hasDetail = Boolean(
    project.challenge ||
    project.solution ||
    project.video ||
    project.designDecisions.length ||
    project.process.length ||
    gallery.length ||
    project.note,
  );
  // Empty details are left out, never shown as gaps.
  const facts = [
    { label: "Project type", value: project.projectType },
    { label: "Organization", value: project.organization },
    { label: "Audience", value: project.audience },
    { label: "My role", value: project.role },
    { label: "Tools", value: project.tools.join(", ") },
  ].filter(({ value }) => value);

  return (
    <article>
      <header className="bg-ink text-white">
        <div className="shell py-14 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="min-w-0">
              {pathway && (
                <Link
                  href={`/pathways/${pathway.slug}`}
                  className="inline-block py-2 text-base underline decoration-pink decoration-3 underline-offset-6 hover:decoration-white"
                >
                  {pathway.title}
                </Link>
              )}
              <h1 className="mt-5 text-[clamp(2.4rem,5vw,3.75rem)] wrap-anywhere">
                {project.title}
              </h1>
              <p className="mt-5 max-w-xl text-xl">{project.summary}</p>
              {project.liveUrl && (
                <div className="mt-8">
                  <ButtonLink
                    href={project.liveUrl}
                    newTabLabel={project.liveNewTabLabel}
                    accessibleLabel={project.liveAccessibleLabel}
                  >
                    {project.liveLabel}
                  </ButtonLink>
                </div>
              )}
            </div>
            {cover ? (
              <Image
                {...cover}
                alt={cover.alt}
                priority
                sizes="(min-width: 1024px) 560px, 90vw"
                className="h-auto w-full rounded-3xl"
              />
            ) : (
              <PathwayMark
                slug={project.pathway}
                className="hidden w-72 justify-self-center [--mark-accent:var(--color-pink)] lg:block"
              />
            )}
          </div>
          {facts.length > 0 && (
            <dl className="mt-14 grid gap-8 border-t border-white/25 pt-8 text-base sm:grid-cols-3">
              {facts.map(({ label, value }) => (
                <div key={label}>
                  <dt className="font-semibold">{label}</dt>
                  <dd className="mt-1">{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </header>

      {hasDetail && (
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
        </div>
      )}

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
