import Link from "next/link";

const styles = {
  pink: "bg-pink text-white hover:bg-white hover:text-ink",
  "pink-on-light": "bg-pink text-white hover:bg-ink",
  white: "bg-white text-ink hover:bg-ink hover:text-white",
  outline: "border-2 border-current hover:bg-white hover:text-ink",
};

export function ButtonLink({
  href,
  variant = "pink",
  children,
}: {
  href: string;
  variant?: keyof typeof styles;
  children: React.ReactNode;
}) {
  const className = `inline-flex min-h-13 items-center justify-center rounded-full px-7 py-2 text-center text-base font-semibold transition-colors ${styles[variant]}`;
  return /^https?:/.test(href) ? (
    <a href={href} className={className} target="_blank" rel="noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
