import Image from "next/image";
import { art } from "@/content/art";

export const metadata = { title: "Blog", alternates: { canonical: "/blog" } };

export default function ArtBlog() {
  return (
    <div className="clay-wrap clay-page">
      <h1 className="clay-h1">Blog</h1>
      {art.blog.map((post, k) => (
        <article key={post.slug} id={post.slug} className="post">
          <header className="post__head">
            <p className="post__date">
              <time dateTime={post.date}>{post.dateLabel}</time>
            </p>
            <h2 className="post__title">{post.title}</h2>
          </header>
          <div className="post__frame" style={{ ["--ar" as string]: `${post.photo.w} / ${post.photo.h}` }}>
            <Image src={post.photo.src} alt={post.photo.alt} width={post.photo.w} height={post.photo.h} sizes="(max-width: 760px) 100vw, 36vw" preload={k === 0} />
          </div>
          <div className="post__body">
            {post.body.map((para, i) => (
              <p key={i} className="clay-text">
                {para}
              </p>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
