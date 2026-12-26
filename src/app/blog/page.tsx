import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PostList } from "@/components/post-list";
import { getBlogPosts, getPinnedPosts } from "@/data/blog";
import { buildWritingTimeline, type WritingItem } from "@/data/medium";
import { siteOgImage } from "@/lib/og";
import { getLocalImageSize } from "@/lib/rehype-image-size";
import { blogNodes, jsonLd } from "@/lib/structured-data";
import "./blog.css";

const title = "Writing";
const description =
  "Adhish Thite's notes from building with LLMs and agents, write-ups of his side projects, and a few setup guides.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog/" },
  openGraph: {
    title,
    description,
    url: "/blog/",
    type: "website",
    images: [{ url: siteOgImage(), width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [siteOgImage()],
  },
};

/** Newest year first. The items arrive newest first. */
function byYear(items: readonly WritingItem[]): [string, WritingItem[]][] {
  const years = new Map<string, WritingItem[]>();
  for (const item of items) {
    const year = item.publishedAt.slice(0, 4);
    years.set(year, [...(years.get(year) ?? []), item]);
  }
  return [...years];
}

export default async function BlogIndexPage() {
  const [posts, pinned] = await Promise.all([getBlogPosts(), getPinnedPosts()]);
  const items = buildWritingTimeline(posts);

  return (
    <main id="main" className="blog wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(...blogNodes(posts)) }}
      />
      <h1 className="display section-title">Writing</h1>

      <ul className="pinned">
        {pinned.map(({ slug, metadata: { title, summary, image } }, i) => {
          const size = image ? getLocalImageSize(image) : null;
          return (
            <li key={slug}>
              {image && size && (
                <div className="shot">
                  <Image
                    src={image}
                    alt=""
                    width={size.width}
                    height={size.height}
                    priority={i === 0}
                    sizes={
                      i === 0
                        ? "(min-width: 68.75rem) 47rem, 100vw"
                        : "(min-width: 68.75rem) 15rem, 100vw"
                    }
                  />
                </div>
              )}
              <div>
                <h2 className="display">
                  <Link href={`/blog/${slug}/`}>{title}</Link>
                </h2>
                <p>{summary}</p>
              </div>
            </li>
          );
        })}
      </ul>

      {byYear(items).map(([year, group]) => (
        <section key={year} className="year" aria-labelledby={`y${year}`}>
          <h2 id={`y${year}`} className="display section-title">
            {year}
          </h2>
          <PostList items={group} heading="h3" withYear={false} />
        </section>
      ))}
    </main>
  );
}
