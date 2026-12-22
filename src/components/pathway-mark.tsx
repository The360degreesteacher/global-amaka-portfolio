import type { PathwaySlug } from "@/data/projects";

/**
 * One flat diagram per pathway, each showing how that kind of learning works.
 * Lines follow the text colour; highlights follow --mark-accent.
 */
const marks: Record<PathwaySlug, React.ReactNode> = {
  // A branching decision, with one route taken
  organizations: (
    <>
      <path d="M34 80h34c22 0 18-50 44-50h40M68 80h84M68 80c22 0 18 50 44 50h40" />
      <circle cx="24" cy="80" r="12" fill="currentColor" />
      <circle cx="164" cy="30" r="12" className="mark-fill" />
      <circle cx="164" cy="80" r="12" />
      <circle cx="164" cy="130" r="12" />
    </>
  ),
  // Pieces to handle and assemble
  "k12-schools": (
    <>
      <rect x="22" y="84" width="60" height="60" rx="4" fill="currentColor" />
      <circle cx="130" cy="114" r="30" className="mark-fill" />
      <path d="M52 18l32 54H20z" />
      <rect x="104" y="18" width="54" height="54" rx="4" />
    </>
  ),
  // Steps that build on each other
  "curriculum-design": (
    <>
      <path d="M14 144h160" />
      <rect x="22" y="108" width="32" height="36" />
      <rect x="62" y="80" width="32" height="64" />
      <rect x="102" y="50" width="32" height="94" fill="currentColor" />
      <rect x="142" y="18" width="32" height="126" className="mark-fill" />
    </>
  ),
  // A workspace with an active panel
  "learning-platforms": (
    <>
      <rect x="14" y="20" width="164" height="124" rx="10" />
      <path d="M14 48h164M66 48v96M30 72h20M30 92h20M30 112h20" />
      <rect x="84" y="66" width="76" height="34" rx="4" className="mark-fill" />
      <path d="M84 120h50" />
    </>
  ),
};

export function PathwayMark({
  slug,
  className = "",
}: {
  slug: PathwaySlug;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 192 160"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`[&_.mark-fill]:fill-(--mark-accent) [&_.mark-fill]:stroke-(--mark-accent) ${className}`}
    >
      {marks[slug]}
    </svg>
  );
}
