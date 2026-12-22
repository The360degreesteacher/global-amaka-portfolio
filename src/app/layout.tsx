import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/data/site";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

const pageTitle = `${site.fullName} | ${site.role} | ${site.name}`;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: {
    default: pageTitle,
    template: `%s | ${site.name}`,
  },
  description: `${site.fullName}, known professionally as ${site.name}. ${site.supportingLine}`,
  authors: [{ name: site.fullName }],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: pageTitle,
    description: site.headline,
  },
};

export const viewport: Viewport = { themeColor: "#120d10" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      className={`${bricolage.variable} ${figtree.variable}`}
    >
      <body>
        <a
          href="#main"
          className="fixed top-3 left-3 z-50 -translate-y-24 rounded-full bg-white px-5 py-3 font-semibold text-ink focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
