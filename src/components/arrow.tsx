export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`size-7 shrink-0 transition-transform ${className}`}
    >
      <path d="M4 12h16M13 5l7 7-7 7" />
    </svg>
  );
}
