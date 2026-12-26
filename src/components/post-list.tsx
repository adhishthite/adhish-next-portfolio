import Link from "next/link";
import type { CSSProperties } from "react";
import type { WritingItem } from "@/data/medium";
import { formatDate } from "@/lib/dates";
import "./post-list.css";

/** Posts, newest first. The line under a title is as long as its read. */
export function PostList({
  items,
  heading: Heading,
  withYear,
}: {
  items: readonly WritingItem[];
  heading: "h2" | "h3";
  withYear: boolean;
}) {
  return (
    <ul className="post-list">
      {items.map((item) => (
        <li key={item.key}>
          <time dateTime={item.publishedAt}>
            {formatDate(item.publishedAt, {
              month: "short",
              day: "numeric",
              ...(withYear && { year: "numeric" }),
            })}
          </time>
          <div>
            <Heading className="display">
              {item.kind === "local" ? (
                <Link href={item.href}>{item.title}</Link>
              ) : (
                <a href={item.href}>{item.title}</a>
              )}
            </Heading>
            {item.readingTime ? (
              <p
                className="length"
                style={{ "--minutes": item.readingTime } as CSSProperties}
              >
                {item.readingTime} min read
              </p>
            ) : (
              <p className="length">On Medium</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
