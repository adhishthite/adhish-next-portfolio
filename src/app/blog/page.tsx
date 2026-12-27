import type { Metadata } from "next";
import { WritingRow } from "@/components/writing-row";
import { getBlogPosts } from "@/data/blog";
import { buildWritingTimeline } from "@/data/medium";
import { siteOgImage } from "@/lib/og";

const title = "Writing";
const intro =
  "Notes from building with LLMs and agents, write-ups of my side projects, and a few setup guides.";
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

export default async function BlogIndexPage() {
  const items = buildWritingTimeline(await getBlogPosts());
  return (
    <main id="main" className="shell inner">
      <h1 className="page-title list-title">{title}</h1>
      <p className="page-meta list-title">{intro}</p>
      <ol className="rows">
        {items.map((item) => (
          <WritingRow key={item.key} item={item} />
        ))}
      </ol>
    </main>
  );
}
