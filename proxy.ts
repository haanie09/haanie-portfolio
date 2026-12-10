import { NextResponse, type NextRequest } from "next/server";

/**
 * The art site lives at art.haanie.com (art.localhost:3000 in dev) and is built from app/art.
 * On that host every page path is served from /art; on the main host, /art pages send
 * visitors to the art host so there is only ever one address for them.
 */
const isArtHost = (host: string) => host.startsWith("art.");

/** www.haanie.com -> art.haanie.com, localhost:3000 -> art.localhost:3000 */
const artHostFor = (host: string) => `art.${host.replace(/^www\./, "")}`;

export function proxy(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  const { pathname, search } = request.nextUrl;

  if (isArtHost(host)) {
    // An old /art/... link on the art host itself: drop the prefix.
    if (pathname === "/art" || pathname.startsWith("/art/")) {
      const url = request.nextUrl.clone();
      url.pathname = pathname.slice(4) || "/";
      return NextResponse.redirect(url, 308);
    }
    const url = request.nextUrl.clone();
    url.pathname = `/art${pathname === "/" ? "" : pathname}`;
    return NextResponse.rewrite(url);
  }

  if (pathname === "/art" || pathname.startsWith("/art/")) {
    const target = new URL(`${request.nextUrl.protocol}//${artHostFor(host)}${pathname.slice(4) || "/"}${search}`);
    return NextResponse.redirect(target, 308);
  }

  return NextResponse.next();
}

export const config = {
  // Pages only: skip Next's own files and anything with a file extension (photos, icons, sitemap).
  matcher: ["/((?!_next/|.*\\.[a-z0-9]+$).*)"],
};
