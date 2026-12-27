import { CaretDown } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";

/** One section of the index: its name stays beside the rows as they scroll. */
export function Run({
  id,
  name,
  rail,
  after,
  children,
}: {
  id: string;
  name: string;
  /** Extra content under the section name */
  rail?: ReactNode;
  /** Shown below the rows */
  after?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-name`} className="run">
      <div className="run-rail">
        <h2 id={`${id}-name`} className="run-name">
          {name}
        </h2>
        {rail}
      </div>
      <div>
        <ol className="rows">{children}</ol>
        {after}
      </div>
    </section>
  );
}

/**
 * A row that opens in place. Native <details>, so it works without JavaScript
 * and find-in-page opens the right row.
 */
export function Row({
  id,
  date,
  title,
  note,
  year,
  featured,
  lead,
  logo,
  children,
}: {
  id: string;
  date: string;
  title: string;
  note: string;
  /** Experience only: the year the left rail rolls to */
  year?: string;
  featured?: boolean;
  /** Keeps the heavier title weight on phones */
  lead?: boolean;
  /** Experience only: shown before the title */
  logo?: ReactNode;
  children: ReactNode;
}) {
  return (
    <li
      id={id}
      className="item"
      data-year={year}
      data-featured={featured || undefined}
      data-lead={lead || undefined}
    >
      <details>
        <summary className="row">
          <span className="row-date">{date}</span>
          <span className="row-name">
            {logo}
            <span className="row-title" data-text={title}>
              {title}
            </span>
          </span>
          <span className="row-note">{note}</span>
          <span aria-hidden className="row-cue">
            <span>+</span>
            <CaretDown weight="bold" />
          </span>
        </summary>
        {children}
      </details>
    </li>
  );
}
