/** Marks information that has not been supplied yet. */
export function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-xl border-2 border-dashed border-current/40 px-5 py-4 text-base">
      <strong className="font-semibold">To be added: </strong>
      {children}
    </p>
  );
}

export function StatusLabel({
  status,
}: {
  status: "placeholder" | "in-progress" | "published";
}) {
  if (status === "published") return null;
  return (
    <span className="inline-block rounded-full border border-current px-3 py-0.5 text-sm font-semibold">
      {status === "placeholder" ? "Placeholder" : "Case study in progress"}
    </span>
  );
}
