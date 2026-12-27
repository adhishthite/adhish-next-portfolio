import type { Metadata } from "next";
import { WritingRow } from "@/components/writing-row";
import { getBlogPosts } from "@/data/blog";
import { buildWritingTimeline } from "@/data/medium";
import { DATA } from "@/data/resume";

export const metadata: Metadata = {
  title: "Not found",
  robots: { index: false, follow: true },
};

export default async function NotFound() {
  const items = buildWritingTimeline(await getBlogPosts()).slice(0, 5);
  return (
    <main id="main" className="shell">
      <div className="hero">
        <div className="hero-name-slot">
          <p aria-hidden className="hero-name">
            {DATA.name}
          </p>
        </div>
        <hr className="hero-rule" />
        <h1 className="lost-line">
          Nothing lives at that address. Here are the five newest posts.
        </h1>
        <ol className="rows">
          {items.map((item) => (
            <WritingRow key={item.key} item={item} />
          ))}
        </ol>
      </div>
    </main>
  );
}
