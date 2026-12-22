/** A native, keyboard-friendly "click to reveal" row. */
export function Disclosure({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <details className="group border-t border-current/25 last:border-b">
      <summary className="flex min-h-16 items-center justify-between gap-6 py-4 font-display text-xl font-semibold tracking-tight">
        {title}
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          className="size-6 shrink-0 transition-transform group-open:rotate-45"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </summary>
      <div className="max-w-xl pb-6">{children}</div>
    </details>
  );
}
