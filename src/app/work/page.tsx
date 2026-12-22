import type { Metadata } from "next";
import Link from "next/link";
import { ProjectList } from "@/components/project-card";
import { pathways, projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Learning experiences, curriculum, simulations and platforms by Global Amaka.",
};

export default function WorkPage() {
  return (
    <div className="min-h-[70vh] bg-blush">
      <div className="shell section">
        <h1 className="text-[clamp(3rem,8vw,5.5rem)]">Work</h1>
        <nav aria-label="Browse by pathway" className="mt-8 mb-12">
          <ul className="flex flex-wrap gap-3">
            {pathways.map(({ slug, title }) => (
              <li key={slug}>
                <Link
                  href={`/pathways/${slug}`}
                  className="inline-flex min-h-11 items-center rounded-full border-2 border-ink px-5 text-base font-semibold transition-colors hover:bg-ink hover:text-white"
                >
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <h2 className="sr-only">All projects</h2>
        <ProjectList projects={projects} />
      </div>
    </div>
  );
}
