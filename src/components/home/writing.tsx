import Link from "next/link";
import { PostList } from "@/components/post-list";
import { getBlogPosts } from "@/data/blog";
import { buildWritingTimeline } from "@/data/medium";

const LATEST = 5;

export async function Writing() {
  const items = buildWritingTimeline(await getBlogPosts());
  return (
    <section className="writing wrap" aria-labelledby="writing-title">
      <h2 id="writing-title" className="display section-title">
        Writing
      </h2>
      <div>
        <PostList items={items.slice(0, LATEST)} heading="h3" withYear />
        <Link className="button" href="/blog/">
          See all {items.length} posts
        </Link>
      </div>
    </section>
  );
}
