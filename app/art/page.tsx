import ShelfBoard from "@/components/ShelfBoard";
import { art } from "@/content/art";

export const metadata = { title: { absolute: art.title } };

/** Home: the Google Site's front page was one photo of the Steeze Donkey; here it opens on it, with the others on the shelf below it. */
export default function ArtHome() {
  return <ShelfBoard pieces={art.ceramics} start={art.featured} />;
}
