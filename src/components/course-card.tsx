import Image from "next/image";
import { academy, type Course } from "@/data/site";
import { Arrow } from "./arrow";

export function CourseCard({ course }: { course: Course }) {
  const { title, description, image } = course;
  return (
    <a
      href={academy.coursesUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col rounded-3xl bg-white p-4 text-ink outline-white transition-transform duration-200 hover:-translate-y-1 focus-visible:-translate-y-1"
    >
      <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-blush">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 768px) 45vw, 90vw"
          className="object-contain"
        />
      </div>
      <div className="flex grow items-start justify-between gap-6 px-3 py-6">
        <div>
          <h3 className="text-2xl decoration-pink decoration-3 underline-offset-6 group-hover:underline group-focus-visible:underline sm:text-3xl">
            {title}
          </h3>
          <p className="mt-3">{description}</p>
          <span className="sr-only">({academy.newTabLabel})</span>
        </div>
        <Arrow className="mt-1 group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5" />
      </div>
    </a>
  );
}
