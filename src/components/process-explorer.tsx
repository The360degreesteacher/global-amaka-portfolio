"use client";

import { useState } from "react";
import { processSteps } from "@/data/site";
import { ButtonLink } from "./button-link";

/** Five stages. Selecting one opens it: columns on desktop, rows on mobile. */
export function ProcessExplorer() {
  const [active, setActive] = useState(0);

  return (
    <ol className="flex flex-col gap-3 lg:h-[28rem] lg:flex-row">
      {processSteps.map((step, index) => {
        const open = index === active;
        return (
          <li
            key={step.title}
            className={`relative min-w-0 overflow-hidden rounded-3xl transition-[flex-grow,background-color] duration-300 lg:basis-0 ${
              open
                ? "bg-pink text-white lg:grow-[3.2]"
                : "bg-blush hover:bg-line lg:grow"
            }`}
          >
            <h3 className="text-2xl">
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`process-${index}`}
                onClick={() => setActive(index)}
                className="flex w-full items-baseline gap-4 rounded-3xl p-6 text-left -outline-offset-6 focus-visible:-outline-offset-6 lg:h-[28rem] lg:flex-col lg:gap-3"
              >
                <span className="text-lg">{index + 1}</span>
                {step.title}
              </button>
            </h3>
            <div
              id={`process-${index}`}
              hidden={!open}
              className="pointer-events-none px-6 pb-7 lg:absolute lg:bottom-0 lg:left-0 lg:w-104 lg:max-w-full"
            >
              <p className="font-display text-2xl leading-snug font-semibold tracking-tight">
                {step.summary}
              </p>
              <p className="mt-4">{step.question}</p>
              {step.link && (
                <div className="pointer-events-auto mt-6 w-fit">
                  <ButtonLink href={step.link.href} variant="outline">
                    {step.link.label}
                  </ButtonLink>
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
