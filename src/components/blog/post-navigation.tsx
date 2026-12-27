import { CaretRight } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import type { BlogPost } from "@/data/blog";

/** Links to the posts either side of this one, by date. */
export function PostNavigation({
  newer,
  older,
}: {
  newer: BlogPost | null;
  older: BlogPost | null;
}) {
  const links = [
    { label: "Newer", rel: "next", post: newer },
    { label: "Older", rel: "prev", post: older },
  ];
  return (
    <nav aria-label="More posts" className="post-more">
      <ul className="rows">
        {links.map(
          ({ label, rel, post }) =>
            post && (
              <li key={label} className="item">
                <Link
                  href={`/blog/${post.slug}/`}
                  rel={rel}
                  className="row row-writing"
                >
                  <span className="row-date">{label}</span>
                  <span className="row-title">{post.metadata.title}</span>
                  <CaretRight aria-hidden weight="bold" className="row-cue" />
                </Link>
              </li>
            ),
        )}
      </ul>
    </nav>
  );
}
