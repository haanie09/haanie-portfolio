import type { Metadata, Viewport } from "next";
import ArtNav from "@/components/ArtNav";
import { art } from "@/content/art";
import { site } from "@/content/site";

const og = art.ceramics.find((p) => p.slug === art.featured) ?? art.ceramics[0];

export const metadata: Metadata = {
  metadataBase: new URL(art.url),
  title: { default: art.title, template: `%s | ${art.title}` },
  description: "Ceramics by Haanie Mohammed, Grandview High School, 2026.",
  alternates: { canonical: "/" },
  openGraph: { title: art.title, siteName: art.title, url: "/", type: "website", images: [{ url: og.src, width: og.w, height: og.h, alt: og.alt }] },
  twitter: { card: "summary_large_image", title: art.title, images: [og.src] },
};

export const viewport: Viewport = {
  themeColor: "#2a2826",
};

export default function ArtLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="clay">
      <a href="#clay-main" className="skip">
        Skip to content
      </a>
      <ArtNav />
      <main id="clay-main" className="clay-main">
        {children}
      </main>
      <footer className="clay-foot">
        <div className="clay-wrap clay-foot__inner">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.url}>haanie.com</a>
        </div>
      </footer>
    </div>
  );
}
