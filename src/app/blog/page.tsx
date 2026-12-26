import type { Metadata } from "next";
import { PinnedPost } from "@/components/blog/pinned-post";
import { Story } from "@/components/blog/story";
import { getBlogPosts, getPinnedPosts } from "@/data/blog";
import {
  buildWritingTimeline,
  MEDIUM_PROFILE_URL,
  type WritingItem,
} from "@/data/medium";
import { DATA } from "@/data/resume";
import { siteOgImage } from "@/lib/og";
import { PERSON_ID } from "@/lib/structured-data";
import "./index.css";

const title = "Writing";
const description =
  "Adhish Thite's notes from building with LLMs and agents, write-ups of his side projects, and a few setup guides.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/blog/",
    types: {
      "application/rss+xml": [{ url: "/rss.xml", title: DATA.name }],
    },
  },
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

function byYear(items: WritingItem[]): [string, WritingItem[]][] {
  const years = new Map<string, WritingItem[]>();
  for (const item of items) {
    const year = item.publishedAt.slice(0, 4);
    const list = years.get(year);
    if (list) list.push(item);
    else years.set(year, [item]);
  }
  return [...years.entries()];
}

export default async function BlogIndexPage() {
  const [posts, pinned] = await Promise.all([getBlogPosts(), getPinnedPosts()]);
  const items = buildWritingTimeline(posts);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: `${DATA.url}/blog/`,
    author: { "@id": PERSON_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.title,
        url: new URL(item.href, DATA.url).toString(),
      })),
    },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="index-head">
        <div className="wrap">
          <h1>{title}</h1>
          <a
            href={MEDIUM_PROFILE_URL}
            target="_blank"
            rel="noopener"
            className="control text-link"
          >
            My Medium profile
          </a>
        </div>
      </header>

      {pinned.length > 0 && (
        <section aria-labelledby="pinned-title" className="wrap pinned-posts">
          <h2 id="pinned-title">Pinned</h2>
          <ul>
            {/* Cards stack on phones, so only the first is sure to be on screen */}
            {pinned.map((post, index) => (
              <PinnedPost key={post.slug} post={post} preload={index === 0} />
            ))}
          </ul>
        </section>
      )}

      <div className="wrap archive">
        {byYear(items).map(([year, yearItems]) => (
          <section key={year} aria-labelledby={`year-${year}`}>
            <h2 id={`year-${year}`} className="section-title">
              {year}
            </h2>
            <ol>
              {yearItems.map((item) => (
                <Story
                  key={item.key}
                  item={item}
                  dateOptions={{ month: "short", day: "numeric" }}
                  showReadingTime
                  morph={
                    !pinned.some((post) => item.key === `local:${post.slug}`)
                  }
                />
              ))}
            </ol>
          </section>
        ))}
      </div>
    </main>
  );
}
