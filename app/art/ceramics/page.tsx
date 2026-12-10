import Image from "next/image";
import { art, cutSrc } from "@/content/art";

export const metadata = { title: "Ceramics", alternates: { canonical: "/ceramics" } };

/**
 * Laid out like the class Google Site's Ceramics page: three columns, filled in order top to bottom, each piece with its caption under it.
 * Each piece's box keeps its original photo's shape, so the columns fall the way they did there.
 */
export default function ArtCeramics() {
  const pieces = art.ceramics;
  // Fill three columns in order, top to bottom: 5 pieces fall 2, 2, 1, as on the class site.
  const per = Math.ceil(pieces.length / 3);
  const cols = [0, 1, 2].map((c) => pieces.slice(c * per, (c + 1) * per)).filter((col) => col.length);
  return (
    <div className="clay-wrap clay-page">
      <h1 className="clay-h1">Ceramics</h1>

      <div className="pieces">
        {cols.map((col, c) => (
          <ul key={c} className="pieces__col">
            {col.map((p) => (
              <li key={p.slug} id={p.slug} className="piece">
                <figure>
                  <div className="piece__box" style={{ ["--ar" as string]: `${p.w} / ${p.h}` }}>
                    <Image src={cutSrc(p)} alt={p.alt} width={p.cut.w} height={p.cut.h} sizes="(max-width: 760px) 90vw, 30vw" preload={c === 0} />
                  </div>
                  <figcaption className="piece__caption">
                    <span className="piece__title">{p.title},</span> <span className="piece__meta">{p.medium}, {p.year}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
