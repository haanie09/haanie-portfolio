/**
 * The words and pieces on haanie.com/art.
 * Ported as-is from the class Google Site (sites.google.com/cherrycreekschools.org/haanie-mohammed-art):
 * same four pages, same biography, captions and blog post. Only the alt text is new.
 */

export type Piece = {
  /** Also the piece's address: art.haanie.com/#red-sun, /ceramics#red-sun. */
  slug: string;
  title: string;
  medium: string;
  year: string;
  src: string;
  w: number;
  h: number;
  alt: string;
  /**
   * The piece lifted off its backdrop: a transparent PNG at /clay/cut/<slug>.png, cropped to the piece.
   * Made from the photo above with Apple's Vision subject lift (scripts/cutout.swift). Width and height of that file.
   */
  cut: { w: number; h: number };
};

/** Where a piece's cut-out lives. */
export const cutSrc = (p: Piece) => `/clay/cut/${p.slug}.png`;

export const art = {
  title: "Haanie Mohammed Art",

  /** Where the art site lives. Its pages are built from app/art; proxy.ts serves them at this host's root. */
  url: "https://art.haanie.com",

  /** The class Google Site's four tabs, kept as the nav. Paths are as seen on art.haanie.com. */
  pages: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/ceramics", label: "Ceramics" },
    { href: "/blog", label: "Blog" },
  ],

  /** The piece the landing page opens on: Steeze Donkey, which was in the 2026 Grandview Art Show. */
  featured: "steeze-donkey",

  about: {
    heading: "Biography",
    photo: { src: "/clay/about.jpg", w: 768, h: 1024, alt: "Haanie in a dark suit and striped tie, standing in front of a houseplant" },
    bio: "Haanie Mohammed is an artist at Grandview High School. He spends his time in Colorado's wilderness, where he engages in activities like snowboarding and stargazing. These hobbies feed directly into his work; the fluid motion of carving down a slope or the vast array of a night sky shows up in the forms and textures he builds in clay. Haanie began his artistic journey in 2026 with his ceramics class, where he explored techniques like pinch pots, slab building, and wheel throwing. From there, he found interest in incorporating features from his hobbies, such as a skiing \"steez\" donkey which made it into the 2026 Grandview Art Show. He's learned that his best work often comes from accidents or failed experiments, and he carries that mindset beyond art, treating mistakes as necessary rather than something to avoid.",
  },

  /** In the order the Google Site shows them. Captions read "Title, Medium, Year". */
  ceramics: [
    {
      slug: "floral-stars",
      title: "Floral Stars",
      medium: "Ceramics",
      year: "2026",
      src: "/clay/floral-stars.jpg",
      w: 1036,
      h: 1600,
      alt: "A tall cylinder vase in deep blue glaze, stamped all over with star and flower shapes, with a scalloped rim",
      cut: { w: 620, h: 1200 },
    },
    {
      slug: "red-sun",
      title: "Red Sun",
      medium: "Ceramics",
      year: "2026",
      src: "/clay/red-sun.jpg",
      w: 1514,
      h: 1600,
      alt: "A cube in glossy red glaze, carved on every face with ridged sunburst lines",
      cut: { w: 1197, h: 1200 },
    },
    {
      slug: "steeze-donkey",
      title: "Steeze Donkey",
      medium: "Ceramics",
      year: "2026",
      src: "/clay/steeze-donkey.jpg",
      w: 1400,
      h: 1600,
      alt: "A clay donkey head in a beanie and goggles with its tongue out, a bead necklace around its carved crosshatch neck",
      cut: { w: 977, h: 1200 },
    },
    {
      slug: "milky-way",
      title: "Milky Way",
      medium: "Ceramics",
      year: "2026",
      src: "/clay/milky-way.jpg",
      w: 1388,
      h: 1600,
      alt: "A round coil vase swirled in purple, white and pale yellow glaze, with a wide rippled rim",
      cut: { w: 1070, h: 1200 },
    },
    {
      slug: "continental-divide",
      title: "Continental Divide",
      medium: "Ceramics",
      year: "2026",
      src: "/clay/continental-divide.jpg",
      w: 1600,
      h: 1312,
      alt: "A square slab dish in blue-green glaze, split by a tan diagonal band with orange and white swirls, standing on a black iron easel",
      cut: { w: 1200, h: 884 },
    },
  ] satisfies Piece[],

  blog: [
    {
      slug: "personal-interests",
      title: "How do your personal interests, hobbies, or experiences appear in your artwork?",
      date: "2026-05-07",
      dateLabel: "May 7, 2026",
      photo: { src: "/clay/cut/steeze-donkey.png", w: 977, h: 1200, alt: "Steeze Donkey, the ski-culture donkey head described in this post" },
      body: [
        "My personal interests and experiences show up in my artwork more than most people probably notice at first glance. My steez donkey is the clearest example of that, a ceramic sculpture built around ski culture, something I'm an active participant in, being from Colorado. The bead necklace around its neck comes from the beaded decorations you see wrapped around trees along ski lifts, the goggles and beanie are just standard equipment on the mountain, and the tongue-out expression captures that laid-back energy that defines snowboard culture. The carved designs covering the body were my way of instilling the vibrancy of a good powder day into the clay. When you're actually on the slopes everything feels alive, and I wanted the piece to reflect that. Astronomy pulls through in my other work the same way, with my vase incorporating a star and my coil pot covered in planets and other intergalactic bodies meant to capture the vastness and randomness of the universe. Most of it wasn't planned from the start, I just kept pulling from things I actually care about, and ended up creating art that reflects who I am.",
      ],
    },
  ],
};

export const caption = (p: Pick<Piece, "title" | "medium" | "year">) => `${p.title}, ${p.medium}, ${p.year}`;
