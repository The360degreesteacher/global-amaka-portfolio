import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { StoryboardPanel } from "@/components/storyboard-panel";
import { storyboard } from "@/data/storyboard";

export const metadata: Metadata = {
  title: storyboard.title,
  description: `${storyboard.label}. ${storyboard.introduction}`,
};

export default function StoryboardPage() {
  return (
    <>
      <header className="bg-ink text-white">
        <div className="shell py-14 lg:py-20">
          <p className="inline-block rounded-full bg-pink px-4 py-1.5 text-base font-semibold">
            {storyboard.label}
          </p>
          <h1 className="mt-6 max-w-3xl text-[clamp(2.4rem,6vw,4.25rem)]">
            {storyboard.title}
          </h1>
          <p className="mt-6 max-w-xl text-xl">{storyboard.introduction}</p>
        </div>
      </header>
      <div className="bg-blush">
        <div className="shell space-y-8 py-12 lg:py-20">
          {storyboard.scenes.map((scene, index) => (
            <StoryboardPanel
              key={scene.title}
              scene={scene}
              number={index + 1}
            />
          ))}
          <p className="max-w-xl text-base">{storyboard.disclaimer}</p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <ButtonLink
              href={`/work/${storyboard.projectSlug}`}
              variant="pink-on-light"
            >
              See the Room 305 project
            </ButtonLink>
            <ButtonLink href="/#process" variant="outline">
              Back to my process
            </ButtonLink>
          </div>
        </div>
      </div>
    </>
  );
}
