"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, site } from "@/data/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isCurrent = (href: string) =>
    href === "/work"
      ? pathname.startsWith("/work") || pathname.startsWith("/pathways")
      : href === pathname;

  return (
    <header className="sticky top-0 z-40 bg-ink text-white">
      <div className="shell flex h-18 items-center justify-between gap-6">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="font-display text-xl font-semibold tracking-tight"
        >
          {site.name}
        </Link>
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
          className="-mr-3 min-h-11 px-3 text-base font-semibold md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav
          id="site-nav"
          aria-label="Main"
          className={`${open ? "block" : "hidden"} absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-white/20 bg-ink pb-6 md:static md:block md:h-auto md:overflow-visible md:border-0 md:pb-0`}
        >
          <ul className="shell md:flex md:gap-7 md:p-0">
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={isCurrent(href) ? "page" : undefined}
                  className="block py-3 font-display text-2xl decoration-pink decoration-3 underline-offset-8 hover:underline aria-[current=page]:underline md:font-sans md:text-base"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
