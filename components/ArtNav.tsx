"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { art } from "@/content/art";

/**
 * The class site's four tabs, always visible (the teacher grades from them), never folded into a menu.
 * Pages are built under /art and served at art.haanie.com's root, so either path marks the tab.
 */
export default function ArtNav() {
  const raw = usePathname() ?? "/";
  const path = raw.replace(/^\/art(?=\/|$)/, "") || "/";
  return (
    <header className="clay-nav">
      <div className="clay-wrap clay-nav__inner">
        <Link href="/" className="clay-nav__name">
          Haanie Mohammed Art
        </Link>
        <nav aria-label="Pages">
          <ul className="clay-nav__tabs">
            {art.pages.map((p) => (
              <li key={p.href}>
                <Link href={p.href} aria-current={path === p.href ? "page" : undefined}>
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
