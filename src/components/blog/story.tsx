import Link from "next/link";
import type { WritingItem } from "@/data/medium";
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
}: {
  item: WritingItem;
  dateOptions?: Intl.DateTimeFormatOptions;
  showReadingTime?: boolean;
}) {
  const medium = item.kind === "medium";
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
      <h3 className="card-title">
        <Link
          href={item.href}
          className="card-link"
          {...(medium && { target: "_blank", rel: "noopener" })}
        >
          {item.title}
        </Link>
      </h3>
    </li>
  );
}
