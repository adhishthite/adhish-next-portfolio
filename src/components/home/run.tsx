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
 * A row, which opens in place if it has more to show. Native <details>, so it works without JavaScript
 * and find-in-page opens the right row.
 */
export function Row({
  id,
  date,
  title,
  note,
  year,
  lead,
  logo,
  children,
}: {
  id: string;
  date: string;
  title: string;
  note: ReactNode;
  /** Experience only: the year the left rail rolls to */
  year?: string;
  /** Keeps the heavier title weight on phones */
  lead?: boolean;
  /** Experience only: shown before the title */
  logo?: ReactNode;
  /** What the row opens to; without it the row is plain text */
  children?: ReactNode;
}) {
  const cells = (
    <>
      <span className="row-date">{date}</span>
      <span className="row-name">
        {logo}
        <span className="row-title" data-text={title}>
          {title}
        </span>
      </span>
      <span className="row-note">{note}</span>
    </>
  );
  return (
    <li id={id} className="item" data-year={year} data-lead={lead || undefined}>
      {children ? (
        <details>
          <summary className="row">
            {cells}
            <CaretDown aria-hidden weight="bold" className="row-cue" />
          </summary>
          {children}
        </details>
      ) : (
        <div className="row">{cells}</div>
      )}
    </li>
  );
}
