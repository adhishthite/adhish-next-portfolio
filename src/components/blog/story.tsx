import Link from "next/link";
import { ViewTransition } from "react";
import type { WritingItem } from "@/data/medium";
import { morphName, postSlug } from "@/lib/morph";
import { formatDate } from "@/lib/utils";
import "./story.css";

/**
 * One dated post in a list: the date (and where it lives) beside the title.
 * The whole row follows the title link.
 */
export function Story({
  item,
  dateOptions,
  showReadingTime = false,
  morph = true,
}: {
  item: WritingItem;
  dateOptions?: Intl.DateTimeFormatOptions;
  showReadingTime?: boolean;
  /** Off when the same post already carries the name elsewhere on the page */
  morph?: boolean;
}) {
  const medium = item.kind === "medium";
  const slug = morph ? postSlug(item.href) : undefined;
  const heading = (
    <h3 className="card-title">
      <Link
        href={item.href}
        className="card-link"
        {...(medium && { target: "_blank", rel: "noopener" })}
      >
        {item.title}
      </Link>
    </h3>
  );
  return (
    <li className="card story">
      <p>
        <time dateTime={item.publishedAt}>
          {formatDate(item.publishedAt, dateOptions)}
        </time>
        {medium && <span>Medium</span>}
        {showReadingTime && item.readingTime && (
          <span>{item.readingTime} min read</span>
        )}
      </p>
      {slug ? (
        <ViewTransition {...morphName("title", slug)}>{heading}</ViewTransition>
      ) : (
        heading
      )}
    </li>
  );
}
