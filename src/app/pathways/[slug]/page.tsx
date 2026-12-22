import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PathwayMark } from "@/components/pathway-mark";
import { ProjectList } from "@/components/project-card";
import { getPathway, getProjectsByPathway, pathways } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => pathways.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pathway = getPathway((await params).slug);
  return { title: pathway?.title, description: pathway?.line };
}

export default async function PathwayPage({ params }: Props) {
  const pathway = getPathway((await params).slug);
  if (!pathway) notFound();
  const projects = getProjectsByPathway(pathway.slug);
  const others = pathways.filter(({ slug }) => slug !== pathway.slug);

  return (
    <>
      <section className="bg-ink text-white">
        <div className="shell grid items-center gap-12 py-16 md:grid-cols-[1fr_auto] lg:py-24">
          <div>
            <h1 className="text-[clamp(2.75rem,7vw,5rem)]">{pathway.title}</h1>
            <p className="mt-6 max-w-lg text-xl">{pathway.detail}</p>
            <ul className="mt-8 flex flex-wrap gap-3 text-base">
              {pathway.includes.map((item) => (
                <li key={item} className="rounded-full border border-white/50 px-4 py-1.5">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <PathwayMark
            slug={pathway.slug}
            className="hidden w-72 [--mark-accent:var(--color-pink)] md:block"
          />
        </div>
      </section>
      <section aria-labelledby="projects-title" className="section bg-blush">
        <div className="shell">
          <h2 id="projects-title" className="mb-10 text-4xl">
            Projects
          </h2>
          {pathway.groups ? (
            <div className="space-y-16">
              {pathway.groups.map((group) => (
                <section key={group} aria-label={group}>
                  <h3 className="mb-6 border-t-2 border-ink pt-5 text-3xl">
                    {group}
                  </h3>
                  <ProjectList
                    headingLevel={4}
                    projects={projects.filter((p) => p.group === group)}
                  />
                </section>
              ))}
            </div>
          ) : (
            <ProjectList projects={projects} />
          )}
        </div>
      </section>
      <nav aria-labelledby="others-title" className="shell py-16">
        <h2 id="others-title" className="text-2xl">
          Other pathways
        </h2>
        <ul className="mt-4 flex flex-wrap gap-x-10">
          {others.map(({ slug, title }) => (
            <li key={slug}>
              <Link
                href={`/pathways/${slug}`}
                className="inline-block py-2 underline decoration-pink decoration-3 underline-offset-6 hover:decoration-ink"
              >
                {title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
