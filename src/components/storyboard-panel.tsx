import type { StoryboardScene } from "@/data/storyboard";
import { StoryboardSketch } from "./storyboard-sketch";

function Cell({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t-2 border-ink p-5 sm:p-6">
      <dt className="text-sm font-bold">{label}</dt>
      <dd className="mt-1.5 text-base">{children}</dd>
    </div>
  );
}

/** One scene: a sheet of cells on desktop, a single stacked card on mobile. */
export function StoryboardPanel({
  scene,
  number,
}: {
  scene: StoryboardScene;
  number: number;
}) {
  const id = `scene-${number}`;
  return (
    <section
      aria-labelledby={id}
      className="overflow-hidden rounded-2xl border-2 border-ink bg-white"
    >
      <div className="flex flex-col gap-x-8 gap-y-2 bg-ink px-5 py-5 text-white sm:px-6 md:flex-row md:items-baseline md:justify-between">
        <h2 id={id} className="text-2xl">
          Scene {number}: {scene.title}
        </h2>
        <p className="text-base">
          <span className="font-bold">Learning purpose: </span>
          {scene.purpose}
        </p>
      </div>
      <div className="lg:grid lg:grid-cols-[23rem_1fr]">
        <div className="p-5 sm:p-6 lg:border-r-2 lg:border-ink">
          <StoryboardSketch name={scene.sketch} />
          <dl className="mt-5">
            <dt className="text-sm font-bold">Visual description</dt>
            <dd className="mt-1.5 text-base">{scene.visual}</dd>
          </dl>
        </div>
        <dl className="md:grid md:grid-cols-2 md:[&>*:first-child]:col-span-2 md:[&>*:nth-child(even)]:border-r-2 lg:[&>*:first-child]:border-t-0">
          <Cell label="Narration or on-screen copy">{scene.narration}</Cell>
          <Cell label="Learner action">{scene.learnerAction}</Cell>
          <Cell label="Interaction or decision">{scene.interaction}</Cell>
          <Cell label="Feedback or consequence">{scene.feedback}</Cell>
          <Cell label="Accessibility and development note">{scene.note}</Cell>
        </dl>
      </div>
    </section>
  );
}
