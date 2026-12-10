import Image from "next/image";
import { art } from "@/content/art";

export const metadata = { title: "About", alternates: { canonical: "/about" } };

export default function ArtAbout() {
  const a = art.about;
  return (
    <div className="clay-wrap clay-page about">
      <h1 className="clay-h1 about__h">{a.heading}</h1>
      <p className="clay-text about__bio">{a.bio}</p>
      <div className="about__photo">
        <Image src={a.photo.src} alt={a.photo.alt} width={a.photo.w} height={a.photo.h} sizes="(max-width: 760px) 80vw, 30vw" preload />
      </div>
    </div>
  );
}
