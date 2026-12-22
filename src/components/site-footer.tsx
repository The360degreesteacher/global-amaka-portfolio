import Link from "next/link";
import { navigation, site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="shell text-base">
        <div className="flex flex-col gap-6 border-t border-white/20 py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="text-pretty">
            <p>
              © {new Date().getFullYear()} {site.fullName} (also known as{" "}
              {site.name}). All rights reserved.
            </p>
            <p className="mt-2 text-sm text-white/80">
              Portfolio designed and developed by {site.fullName}.
            </p>
          </div>
          <nav aria-label="Footer" className="lg:shrink-0">
            <ul className="flex flex-wrap gap-x-6 gap-y-1">
              {navigation.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-block py-2 underline-offset-4 hover:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
