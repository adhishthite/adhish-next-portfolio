import Link from "next/link";
import { WritingRow } from "@/components/writing-row";
import { getBlogPosts } from "@/data/blog";
import { buildWritingTimeline } from "@/data/medium";
import { Run } from "./run";

const HOME_POSTS = 6;

export async function Writing() {
  const items = buildWritingTimeline(await getBlogPosts());
  return (
    <Run
      id="writing"
      name="Writing"
      rail={
        <Link href="/blog/" className="run-more">
          All writing
        </Link>
      }
      after={
        <Link href="/blog/" className="phone-more">
          All writing
        </Link>
      }
    >
      {items.slice(0, HOME_POSTS).map((item) => (
        <WritingRow key={item.key} item={item} />
      ))}
    </Run>
  );
}
