import Image from "next/image";
import Link from "next/link";
import { getPathway, type Project } from "@/data/projects";
import { Arrow } from "./arrow";
import { PathwayMark } from "./pathway-mark";

type Layout = "row" | "tile";

const layouts: Record<Layout, { card: string; sizes: string }> = {
  row: {
    card: "md:grid md:grid-cols-[24rem_1fr] md:items-center md:gap-6",
    sizes: "(min-width: 768px) 384px, 90vw",
  },
  tile: { card: "", sizes: "(min-width: 768px) 45vw, 90vw" },
};

export function ProjectCard({
  project,
  layout = "tile",
  headingLevel = 3,
}: {
  project: Project;
  layout?: Layout;
  /** Keeps the outline in order when a list sits inside a subsection. */
  headingLevel?: 3 | 4;
}) {
  const Heading = headingLevel === 4 ? "h4" : "h3";
  const cover = project.images[0];
  const { card, sizes } = layouts[layout];

  return (
    <Link
      href={`/work/${project.slug}`}
      className={`group flex h-full flex-col rounded-3xl bg-white p-4 ${card}`}
    >
      <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl bg-blush [--mark-accent:var(--color-pink)]">
        {cover ? (
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes={sizes}
            className="object-contain"
          />
        ) : (
          <PathwayMark slug={project.pathway} className="w-32" />
        )}
      </div>
      <div className="flex grow items-start justify-between gap-6 px-3 py-5">
        <div>
          <p className="text-base text-muted">
            {project.group ?? getPathway(project.pathway)?.title}
          </p>
          <Heading className="mt-2 text-2xl decoration-pink decoration-3 underline-offset-6 group-hover:underline sm:text-3xl">
            {project.title}
          </Heading>
          <p className="mt-3">{project.summary}</p>
        </div>
        <Arrow className="mt-9 group-hover:translate-x-1.5" />
      </div>
    </Link>
  );
}

export function ProjectList({
  projects,
  layout = "tile",
  headingLevel = 3,
}: {
  projects: Project[];
  layout?: Layout;
  /** Keeps the outline in order when a list sits inside a subsection. */
  headingLevel?: 3 | 4;
}) {
  return (
    <ul className={`grid gap-5 ${layout === "tile" ? "md:grid-cols-2" : ""}`}>
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectCard
            project={project}
            layout={layout}
            headingLevel={headingLevel}
          />
        </li>
      ))}
    </ul>
  );
}
