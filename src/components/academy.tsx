import Link from "next/link";
import { academy } from "@/data/site";
import { ButtonLink } from "./button-link";
import { CourseCard } from "./course-card";

export function Academy() {
  return (
    <section
      id="academy"
      aria-labelledby="academy-title"
      className="section bg-pink text-white"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-20">
          <div>
            <p className="font-display text-2xl leading-tight font-semibold tracking-tight">
              {academy.name}
            </p>
            <h2
              id="academy-title"
              className="mt-5 text-[clamp(2.5rem,6vw,4.75rem)]"
            >
              {academy.heading}
            </h2>
          </div>
          <div>
            <p className="text-xl">{academy.description}</p>
            <p className="mt-5 text-base font-semibold">{academy.role}</p>
          </div>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16">
          {academy.courses.map((course) => (
            <li key={course.title}>
              <CourseCard course={course} />
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col items-start gap-x-8 gap-y-5 sm:flex-row sm:items-center">
          <ButtonLink
            href={academy.coursesUrl}
            variant="white"
            newTabLabel={academy.newTabLabel}
          >
            {academy.buttonLabel}
          </ButtonLink>
          <Link
            href={`/work/${academy.projectSlug}`}
            className="py-2 text-base underline decoration-2 underline-offset-6 hover:decoration-4"
          >
            {academy.founderLinkLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
