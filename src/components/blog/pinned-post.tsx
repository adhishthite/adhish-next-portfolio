import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/data/blog";
import { formatDate } from "@/lib/utils";

/** A pinned post on the writing index: its artwork, title and date. */
export function PinnedPost({
  post,
  preload = false,
}: {
  post: BlogPost;
  preload?: boolean;
}) {
  const { title, publishedAt, image, summary } = post.metadata;
  return (
    <li className="card pinned">
      <span className="media-frame" data-media-frame data-project={post.slug}>
        <span className="media-layer" data-media-layer>
          {image ? (
            <Image
              src={image}
              alt=""
              fill
              preload={preload}
              sizes="(min-width: 850px) 27vw, 88vw"
            />
          ) : (
            <span className="pinned-summary">{summary}</span>
          )}
        </span>
      </span>
      <h3 className="card-title">
        <Link href={`/blog/${post.slug}/`} className="card-link">
          {title}
        </Link>
      </h3>
      <p>
        <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
      </p>
    </li>
  );
}
