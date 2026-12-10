---
name: Haanie Mohammed Art (art.haanie.com)
description: A studio shelf of fired stoneware; the pieces' own glaze is the only color.
colors:
  ground: "#2a2826"
  slip: "#ece7df"
  slip-2: "#aaa298"
  rule: "rgb(236 231 223 / 0.14)"
  plank-edge: "#6b5f55"
  plank-face: "#3d3530"
  selection: "#c9b08c"
  scrollbar-thumb: "#5c5650"
typography:
  display:
    fontFamily: "Overpass Variable, Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(48px, 6.4vw, 96px)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  display-board:
    fontFamily: "Overpass Variable, Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(40px, 4.6vw, 72px)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Overpass Variable, Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(28px, 2.8vw, 40px)"
    fontWeight: 750
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Overpass Variable, Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  wordmark:
    fontFamily: "Overpass Variable, Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "19px"
    fontWeight: 750
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Overpass Variable, Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.66
  label:
    fontFamily: "Overpass Variable, Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 600
  meta:
    fontFamily: "Overpass Variable, Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 500
rounded:
  focus: "4px"
  photo: "10px"
spacing:
  gutter: "24px"
  gutter-mobile: "18px"
  nav-h: "76px"
  nav-h-mobile: "104px"
  shelf-h: "96px"
  shelf-h-mobile: "58px"
  plank: "12px"
  container: "1320px"
components:
  nav-tab:
    textColor: "{colors.slip-2}"
    typography: "{typography.label}"
    padding: "10px 0 6px"
  nav-tab-hover:
    textColor: "{colors.slip}"
  nav-tab-active:
    textColor: "{colors.slip}"
  shelf:
    backgroundColor: "{colors.plank-face}"
    padding: "10px clamp(16px, 2vw, 28px) 12px"
  shelf-piece:
    height: "{spacing.shelf-h}"
  board-title:
    textColor: "{colors.slip}"
    typography: "{typography.display-board}"
  piece-caption-title:
    textColor: "{colors.slip}"
    typography: "{typography.title}"
  piece-caption-meta:
    textColor: "{colors.slip-2}"
    typography: "{typography.meta}"
  about-photo:
    rounded: "{rounded.photo}"
  footer:
    textColor: "{colors.slip-2}"
    padding: "22px 24px 30px"
---

<!-- SCOPE: This file documents ONLY the art site, art.haanie.com (built from app/art, components/ArtNav.tsx, components/ShelfBoard.tsx, content/art.ts, and the "art.haanie.com: the shelf" section at the end of app/globals.css, all scoped under .clay). The root haanie.com site is a separate world (the US highway-sign system); its tokens live in the earlier sections of app/globals.css (":root" and onward) and are NOT documented here. Nothing below applies to the root site, and nothing from the root site's system belongs on the art site. -->

# Design System: Haanie Mohammed Art (art.haanie.com)

## Overview

**Creative North Star: "The Studio Shelf"**

The art site is a dark studio shelf of fired stoneware. Every piece is lifted out of its photo as a transparent cut-out and stands directly on a near-black, faintly speckled stoneware ground, so the only color anywhere on the site is the glaze of the work itself. The home page brings one piece forward at full height, sets its title in its own column to the left, and lines every piece up on a single plank below; picking one off the plank brings it forward with a soft cross-fade.

The interface is pale clay-white type and nothing else: no panels, no cards, no shadows, no accent color. It is deliberately its own world, not a recolor of the root site's highway signs, and it keeps the class Google Site's structure (four tabs, verbatim text, three-column Ceramics page) because a teacher grades it from that structure.

Density is low and the work is large. Type is one family, Overpass, used heavy and tight for titles and plain for reading.

**Key Characteristics:**
- Dark fired-stoneware ground with a faint iron-spot speckle; pale clay text.
- Pieces as transparent cut-outs standing on the ground, never inside a frame or panel.
- One plank shelf as the home page's primary control and the site's signature.
- Four tabs always visible at every width; never a menu.
- One motion: the cross-fade between pieces.

## Colors

A monochrome warm-clay neutral set; the color is supplied entirely by the photographed glazes.

### Neutral
- **Fired Stoneware** (ground): the page ground on every art route, under a faint SVG speckle (pale dots at 5% and dark dots at 18%, 180px tile); also the browser theme color and the body background.
- **Pale Slip** (slip): all primary text, the active-tab underline, the picked-piece mark on the plank, focus outlines.
- **Dusty Slip** (slip-2): secondary text (captions' medium and year, board meta, post dates, idle tabs, footer), 6.4:1 on the ground.
- **Slip Hairline** (rule): the one divider, the footer's top border.
- **Plank Edge** (plank-edge): the 2px lit top edge of the shelf plank.
- **Plank Face** (plank-face): the plank's front face below that edge.
- **Raw Clay** (selection): text-selection background, with Fired Stoneware text.
- **Kiln Ash** (scrollbar-thumb): scrollbar thumb against the ground.

### Named Rules
**The Glaze Only Rule.** The pieces' own glaze is the only color on the site. No accent, no hand-sampled glaze swatches, no tinted UI. Every interface color is a warm clay neutral from the set above.

## Typography

**Display Font:** Overpass Variable (with Overpass, Helvetica Neue, Arial, sans-serif)
**Body Font:** Overpass Variable (same stack)

**Character:** One family carries everything: very heavy and tightly tracked at title sizes so a single word holds its own beside a large piece, plain and open at reading size.

### Hierarchy
- **Display** (800, clamp 48–96px, 0.95, -0.035em): inner-page headings (Biography, Ceramics, Blog).
- **Display Board** (800, clamp 40–72px, 0.92, -0.035em; 40–56px under 760px): the picked piece's title on the home page; balanced wrap.
- **Headline** (750, clamp 28–40px, 1.12, -0.02em): blog post titles.
- **Title** (700, 20px, 1.3, -0.01em): piece titles in Ceramics captions.
- **Wordmark** (750, 19px; 17px under 760px): "Haanie Mohammed Art" in the bar.
- **Body** (400, 19px, 1.66, max 64ch, pretty wrap): biography and blog paragraphs (About bio scales 19–21px).
- **Label** (600, 17px; 16px under 760px): nav tabs.
- **Meta** (500, 16–17px, Dusty Slip): "Ceramics, 2026" lines and post dates. Footer is 15px.

### Named Rules
**The Verbatim Rule.** Ported text (biography, captions in the form "Title, Medium, Year", the blog post) stays exactly as on the class Google Site. Type styles may change; the words may not. Only alt text is new.

## Layout

A single centered container (1320px plus a 24px gutter each side; 18px gutter under 760px). The bar is 76px tall (104px under 760px, where it stacks into two rows).

**Home (the board):** a two-column grid, title column at 30% and the stage taking the rest. The stage is the viewport height minus the bar and 168px (minimum 380px); the cut-out is centered and contained in it at its own aspect ratio. The title and meta sit bottom-aligned in the left column. The shelf spans below, aligned right. Under 760px the board becomes one column: stage (52svh), then title, then a full-width shelf with pieces spaced evenly at 58px.

**Ceramics:** a three-column grid like the class Google Site (24–48px column gap, columns top-aligned). Pieces fill the columns in order, top to bottom, ceil(n / 3) per column, so five pieces fall 2, 2, 1. Each cut-out sits in a box that keeps its original photo's aspect ratio, contained (`object-fit: contain`), with its caption under it and 32–52px below each piece. No shelf, no index, no alternating sides. Under 760px it becomes one column, max 440px, centered.

**About:** 12-column grid; bio spans 7, photo spans 4 from column 9 (5 from column 8 at 1080px and below); stacked under 760px with the photo at most 360px.

**Blog:** 12-column grid; the photo spans 5 and sticks at 24px from the top while the date, title and body span 6 from column 7; stacked under 760px with the photo at most 420px.

Breakpoints: 1080px and 760px.

### Named Rules
**The Own Column Rule.** Text never overlaps a piece. The home title has its own column beside the stage; captions sit under their piece. No text is set over an image.

**The Grows By Itself Rule.** A new piece needs only its photo (`public/clay/<slug>.jpg`), its cut-out (`public/clay/cut/<slug>.png`, made with `scripts/cutout.swift`) and its entry in `content/art.ts`. No per-piece color, position or layout value is ever hand-set; the shelf grows and scrolls sideways when it runs out of room.

## Elevation & Depth

Completely flat. There are no shadows anywhere on the art site (focus rings explicitly clear `box-shadow`) and no tonal surface layers. Depth comes only from the cut-outs standing on the ground, from the dimming of unpicked pieces on the shelf, and from the plank's two flat bands (lit edge over darker face). Blog photos fade into the ground at every edge with a 9% mask instead of being framed.

### Named Rules
**The No Card Rule.** No shadows, no cards, no panels, no white pages. A piece never sits on a backdrop rectangle; if a cut-out is missing, make the cut-out rather than framing the photo.

## Shapes

Square and unbordered. The only corner radius on content is the About portrait (10px, clipped). Focus outlines carry a 4px radius. The only lines are the footer hairline, the 2px active-tab underline, the 2px plank edge and the 22px by 2px mark under the picked piece. The silhouettes of the cut-outs are the site's shapes.

## Components

### Navigation
Quiet, permanent wayfinding taken from the class site.
- **Style:** wordmark left, four tabs (Home, About, Ceramics, Blog) right, no background.
- **Default:** Dusty Slip, 600 weight, 2px transparent bottom border.
- **Hover:** text brightens to Pale Slip (0.2s); nothing moves.
- **Active:** Pale Slip with a 2px Pale Slip underline (`aria-current`).
- **Mobile:** under 760px the wordmark takes one row and the four tabs spread across the next with space-between. Never collapsed into a menu.

### The Shelf (signature)
One plank holding every piece at one height. It appears only on Home, under the board; no other page carries a shelf.
- **Plank:** a 12px band at the bottom of the row: 2px Plank Edge on top, Plank Face below, scrolling with the pieces.
- **Pieces:** cut-outs at 96px tall (58px on mobile), 20–36px apart, as buttons with `aria-pressed`.
- **Idle:** 62% opacity, 70% saturation. **Hover or picked:** full opacity and saturation (0.25s). Hover lifts the dimming and does nothing else.
- **Picked mark:** a 22px by 2px Pale Slip line on the plank's face under the picked piece.
- **Focus:** dashed 2px Pale Slip outline.

### The Board (home)
- **Stage:** every cut-out is stacked in one cell; only the picked one is on.
- **Motion:** the one transition on the site: opacity and a 10px blur clear over 0.45s, scale 0.985 to 1 over 0.6s, `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Behavior:** clicking a shelf piece or pressing Left/Right arrows steps through pieces (wrapping); each piece deep-links by slug (`#red-sun`) and the hash is followed. The label region is `aria-live="polite"`.

### Piece Caption (Ceramics)
- Title in Title style followed by a comma, then "Medium, Year" in Meta, under the piece, balanced wrap. Each piece anchors by slug.

### Footer
- One quiet line over a Slip Hairline: email left, haanie.com right, 15px Dusty Slip; links brighten to Pale Slip and underline on hover. This is the only link back to the root site.

## Do's and Don'ts

### Do:
- **Do** let the glaze be the only color; keep every UI value inside the warm clay neutrals.
- **Do** show every piece as its transparent cut-out on the ground, at its own aspect ratio.
- **Do** keep text in its own column or under the piece, never over it.
- **Do** keep Home, About, Ceramics and Blog visible as tabs at every width.
- **Do** keep ported text verbatim and captions in the "Title, Medium, Year" form.
- **Do** add a piece with only its photo, its cut-out and its content entry.
- **Do** keep motion to the one cross-fade; hover lifts dimming or brightens a link, and never moves anything.

### Don't:
- **Don't** add shadows, cards, panels, backdrop rectangles or white pages.
- **Don't** add an accent color, glaze swatches sampled by hand, or numbering on pieces.
- **Don't** fold the tabs into a hamburger or any menu.
- **Don't** set any text over a piece or photo.
- **Don't** add hover lifts, scales or slides, or a second animation.
- **Don't** reuse the root site's highway-sign colors, signs or Safar material here.
