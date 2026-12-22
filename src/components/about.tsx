import { about, speaking } from "@/data/site";
import { ButtonLink } from "./button-link";
import { Disclosure } from "./disclosure";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <h2 id="about-title" className="title-lg">
              {about.title}
            </h2>
            <p className="mt-4 text-base text-muted">{about.identity}</p>
            <ul className="mt-10 grid grid-cols-2 gap-6 sm:max-w-md">
              {about.experience.map(({ years, field }) => (
                <li key={field}>
                  <span className="block font-display text-6xl leading-none font-semibold tracking-tight text-pink">
                    {years}
                  </span>
                  <span className="mt-2 block text-base">years {field}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-display text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
              {/* A word joiner keeps the dash from starting a line. */}
              {about.statement.replace("—", "\u2060—")}
            </p>
            <div className="mt-8 max-w-2xl space-y-5">
              {about.introduction.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-8 rounded-3xl bg-ink p-7 text-white sm:p-12 lg:mt-24 lg:grid-cols-2 lg:items-center lg:gap-16">
          <p className="font-display text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl sm:leading-[1.08]">
            {about.philosophy.highlight}
          </p>
          <p>{about.philosophy.support}</p>
        </div>

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <p className="text-xl">{about.closing}</p>
          <div>
            {about.principles.map(({ title, detail }) => (
              <Disclosure key={title} title={title}>
                <p>{detail}</p>
              </Disclosure>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start gap-6 rounded-3xl bg-blush p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-xl">
            <h3 className="text-2xl">{speaking.title}</h3>
            <p className="mt-3 text-base">{speaking.description}</p>
          </div>
          <div className="lg:shrink-0">
            <ButtonLink href={speaking.url} variant="pink-on-light">
              {speaking.buttonLabel}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
