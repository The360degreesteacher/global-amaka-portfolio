import { contactLinks } from "@/data/site";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section bg-ink text-white"
    >
      <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 id="contact-title" className="title-lg">
            What should people be able to do?
          </h2>
          <p className="mt-5 max-w-md">
            Start there. Tell me the goal and who it’s for.
          </p>
        </div>
        <dl className="self-end">
          {contactLinks.map(({ label, text, href }) => (
            <div
              key={label}
              className="flex flex-wrap items-center justify-between gap-x-6 border-t border-white/25 py-5 last:border-b"
            >
              <dt className="font-display text-xl font-semibold">{label}</dt>
              <dd>
                {href ? (
                  <a
                    href={href}
                    {...(href.startsWith("http") && {
                      target: "_blank",
                      rel: "noreferrer",
                    })}
                    className="underline decoration-pink decoration-3 underline-offset-6 hover:decoration-white"
                  >
                    {text || label}
                    {href.startsWith("http") && (
                      <span className="sr-only"> (opens in a new tab)</span>
                    )}
                  </a>
                ) : (
                  "To be added"
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
