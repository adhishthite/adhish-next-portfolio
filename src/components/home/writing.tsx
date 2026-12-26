import Link from "next/link";
import { Story } from "@/components/blog/story";
import { getBlogPosts } from "@/data/blog";
import { buildWritingTimeline } from "@/data/medium";
import { DATA } from "@/data/resume";
import { postSlug } from "@/lib/morph";
import "./writing.css";

const SHOWN = 5;

export async function Writing() {
  // Projects above already carry the names of their posts
  const projects = DATA.projects.map((project) => postSlug(project.href));
  const items = buildWritingTimeline(await getBlogPosts()).slice(0, SHOWN);
  return (
    <section id="writing" aria-labelledby="writing-title" className="writing">
      <div className="wrap writing-layout">
        <div className="writing-head">
          <h2 id="writing-title" className="section-title">
            Writing
          </h2>
          <Link href="/blog/" className="control text-link !justify-start">
            All posts
          </Link>
        </div>
        <ol>
          {items.map((item) => (
            <Story
              key={item.key}
              item={item}
              morph={!projects.includes(postSlug(item.href))}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
