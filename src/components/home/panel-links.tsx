import Link from "next/link";
import type { PanelLink } from "@/data/resume";

/** The links at the end of an opened row. */
export function PanelLinks({ links }: { links: readonly PanelLink[] }) {
  return (
    <div className="panel-links">
      {links.map(({ href, label }) =>
        href.startsWith("/") ? (
          <Link key={href} href={href}>
            {label}
          </Link>
        ) : (
          <a key={href} href={href} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        ),
      )}
    </div>
  );
}
