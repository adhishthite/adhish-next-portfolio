import { ArrowUpRight, CaretRight } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ViewTransition } from "react";
import type { WritingItem } from "@/data/medium";
import { formatDate } from "@/lib/utils";

const monthYear = { month: "short", year: "numeric" } as const;

/** One post in a list. Its title travels to the post page and back. */
export function WritingRow({ item }: { item: WritingItem }) {
  const external = item.kind === "medium";
  const title = (
    <span className="row-title" data-text={external ? undefined : item.title}>
      {item.title}
      {external && <span className="row-source">Medium</span>}
    </span>
  );
  const content = (
    <>
      <time className="row-date" dateTime={item.publishedAt}>
        {formatDate(item.publishedAt, monthYear)}
      </time>
      <span className="row-main">
        {item.slug ? (
          <ViewTransition
            name={`post-${item.slug}`}
            share="post-title"
            default="none"
          >
            {title}
          </ViewTransition>
        ) : (
          title
        )}
        {item.summary && <span className="row-note">{item.summary}</span>}
      </span>
      {external ? (
        <ArrowUpRight aria-hidden weight="bold" className="row-cue" />
      ) : (
        <CaretRight aria-hidden weight="bold" className="row-cue" />
      )}
    </>
  );

  return (
    <li className="item">
      {external ? (
        <a
          className="row row-writing"
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {content}
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ) : (
        <Link className="row row-writing" href={item.href}>
          {content}
        </Link>
      )}
    </li>
  );
}
