import Link from "next/link";
import type { Pathway } from "@/data/projects";
import { Arrow } from "./arrow";
import { PathwayMark } from "./pathway-mark";

const tones: Record<Pathway["slug"], string> = {
  organizations: "bg-ink text-white [--mark-accent:var(--color-pink)]",
  "k12-schools": "bg-blush [--mark-accent:var(--color-pink)]",
  "curriculum-design":
    "border-2 border-ink bg-white [--mark-accent:var(--color-pink)]",
  "learning-platforms": "bg-pink text-white [--mark-accent:var(--color-ink)]",
};

export function PathwayCard({ pathway }: { pathway: Pathway }) {
  return (
    <Link
      href={`/pathways/${pathway.slug}`}
      className={`group flex h-full flex-col justify-between gap-12 rounded-3xl p-7 outline-ink sm:p-9 ${tones[pathway.slug]}`}
    >
      <PathwayMark slug={pathway.slug} className="w-32 sm:w-40" />
      <div className="flex items-end justify-between gap-6">
        <div>
          <h3 className="text-3xl sm:text-4xl">{pathway.title}</h3>
          <div className="mt-3 block">{pathway.line}</div>
        </div>
        <Arrow className="mb-1 group-hover:translate-x-1.5" />
      </div>
    </Link>
  );
}
