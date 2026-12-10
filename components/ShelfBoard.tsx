"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { cutSrc, type Piece } from "@/content/art";

/**
 * The landing page: one piece at full size, and every piece standing on a shelf below it.
 * Pick one off the shelf (or use the arrow keys) to bring it forward; the address (#red-sun) keeps the choice linkable.
 * A new piece needs nothing but its photo and cut-out: the shelf grows by itself.
 */
export default function ShelfBoard({ pieces, start }: { pieces: Piece[]; start: string }) {
  const first = Math.max(0, pieces.findIndex((p) => p.slug === start));
  const [i, setI] = useState(first);

  const show = useCallback(
    (next: number) => {
      const k = (next + pieces.length) % pieces.length;
      setI(k);
      history.replaceState(null, "", `#${pieces[k].slug}`);
    },
    [pieces],
  );

  // Open on the piece in the address, if there is one, and follow the address if it changes.
  useEffect(() => {
    const read = () => {
      const k = pieces.findIndex((p) => p.slug === location.hash.slice(1));
      if (k >= 0) setI(k);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [pieces]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.metaKey || e.ctrlKey || e.defaultPrevented) return;
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, select, [contenteditable]")) return;
      if (e.key === "ArrowRight") show(i + 1);
      else if (e.key === "ArrowLeft") show(i - 1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [i, show]);

  const p = pieces[i];
  return (
    <section className="board" aria-labelledby="board-title">
      <h1 className="sr-only">Haanie Mohammed Art</h1>
      <div className="board__stage">
        {pieces.map((q, k) => (
          <div
            key={q.slug}
            className={`board__frame${k === i ? " is-on" : ""}`}
            style={{ ["--ar" as string]: `${q.cut.w} / ${q.cut.h}` }}
            aria-hidden={k !== i}
          >
            <Image
              src={cutSrc(q)}
              alt={k === i ? q.alt : ""}
              width={q.cut.w}
              height={q.cut.h}
              sizes="(max-width: 760px) 90vw, 50vw"
              preload={k === first}
            />
          </div>
        ))}
      </div>

      <div className="board__label" aria-live="polite">
        <h2 id="board-title" className="board__title">
          {p.title}
        </h2>
        <p className="board__meta">
          {p.medium}, {p.year}
        </p>
      </div>

      <div className="board__shelf">
        <ul className="shelf" aria-label="Pieces">
          {pieces.map((q, k) => (
            <li key={q.slug}>
              <button type="button" className="shelf__piece" aria-pressed={k === i} aria-label={q.title} title={q.title} onClick={() => show(k)}>
                <Image src={cutSrc(q)} alt="" width={q.cut.w} height={q.cut.h} sizes="160px" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
