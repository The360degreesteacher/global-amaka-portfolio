import Image from "next/image";
import Link from "next/link";
import { getPathway, type Project } from "@/data/projects";
import { Arrow } from "./arrow";
import { PathwayMark } from "./pathway-mark";
import { StatusLabel } from "./placeholder";

export function ProjectCard({ project }: { project: Project }) {
  const cover = project.images[0];
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group grid items-center gap-x-10 gap-y-5 rounded-3xl bg-white p-5 sm:grid-cols-[13rem_1fr_auto] sm:pr-9"
    >
      <div className="relative flex aspect-4/3 items-center justify-center overflow-hidden rounded-2xl bg-blush [--mark-accent:var(--color-pink)]">
        {cover ? (
          <Image
            src={cover.src}
            alt=""
            fill
            sizes="(min-width: 640px) 208px, 90vw"
            className="object-cover"
          />
        ) : (
          <PathwayMark slug={project.pathway} className="w-28" />
        )}
      </div>
      <div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-base text-muted">
          {getPathway(project.pathway)?.title}
          <StatusLabel status={project.status} />
        </div>
        <h3 className="mt-3 text-2xl decoration-pink decoration-3 underline-offset-6 group-hover:underline sm:text-3xl">
          {project.title}
        </h3>
        <div className="mt-2 block">{project.summary}</div>
      </div>
      <Arrow className="hidden group-hover:translate-x-1.5 sm:block" />
    </Link>
  );
}

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="space-y-5">
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}
