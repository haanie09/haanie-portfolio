# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **haanie.com (root):** reviewers of Haanie Mohammed's applications (The Academy fellowship, colleges) who want to see what he built: Safar, Steel City Codes, FBLA, DECA.
- **art.haanie.com:** Haanie's ceramics teacher at Grandview High School, who grades it for the ceramics class, plus anyone else who wants to see his ceramics.

## Product Purpose
A personal site for a high-school senior in Aurora, Colorado. The root page makes the case for him as a builder. The art site, art.haanie.com, is his ceramics portfolio for class: it must show the work, the biography and the class blog post clearly enough to be graded.

## Positioning
Everything on it is real and his: real production numbers for Safar, his own photos, his own ceramics and his own writing. Nothing is invented.

## Operating Context
- art.haanie.com replaces the class Google Site (sites.google.com/cherrycreekschools.org/haanie-mohammed-art) as the place the teacher looks. Its tabs, Home, About, Ceramics and Blog, are a class requirement and must stay obvious.
- Static Next.js site on Vercel. The art pages are built from `app/art` and served at art.haanie.com by `proxy.ts`; haanie.com/art redirects there.
- Each piece shows as a cut-out lifted from its own photo (`public/clay/cut/`, made with `scripts/cutout.swift`), so adding a piece takes only its photo.
- All copy lives in `content/site.ts` (root) and `content/art.ts` (art).

## Capabilities and Constraints
- The art site keeps four separate pages: Home, About, Ceramics, Blog.
- Ported art text (biography, captions, blog post) stays verbatim; only alt text was written new.
- The art site links back to haanie.com quietly (one link home plus email); it is its own world, not a recolor of the root page.

## Brand Commitments
- Name: Haanie Mohammed. Email: me@haanie.com.
- Copy register: plain, declarative, portfolio voice, not college-essay.
- `draft()` marks wording Claude composed on the root page; the user rewrites it.

## Evidence on Hand
- Ceramics, all 2026: Floral Stars, Red Sun, Steeze Donkey, Milky Way, Continental Divide (`public/clay/`). Steeze Donkey was in the 2026 Grandview Art Show.
- Biography and one blog post (May 7, 2026) in `content/art.ts`.
- No artist statement, process photos or per-piece descriptions exist yet; do not invent them.

## Product Principles
1. The work leads; interface recedes.
2. Real facts only; no invented claims, numbers or quotes.
3. Requirements a grader looks for are easy to find.
