import { EnvelopeSimple } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import { Icons } from "@/components/icons";
import type { BlogPost } from "@/data/blog";
import { CURRENT_ROLE, DATA } from "@/data/resume";
import { cn } from "@/lib/utils";

/** Small round portrait, framed on the face. */
export function Avatar({
  size,
  className,
}: {
  size: number;
  className?: string;
}) {
  return (
    <Image
      src={DATA.avatarUrl}
      alt=""
      width={size}
      height={size}
      className={cn("avatar", className)}
      style={{ width: size, height: size }}
    />
  );
}

export function AuthorCard() {
  return (
    <section aria-label="About the author" className="author-card">
      <Avatar size={56} />
      <div>
        <p className="author-name">{DATA.name}</p>
        <p className="author-bio">
          {CURRENT_ROLE.title} at {CURRENT_ROLE.company}. I write about agents,
          LLMs, and the tools I build. If this post was useful or wrong, I’d
          like to hear about it.
        </p>
        <div className="author-actions">
          <a
            href={`mailto:${DATA.contact.email}`}
            className="control button-primary"
          >
            <EnvelopeSimple aria-hidden className="size-4.5" />
            Email me
          </a>
          <a
            href={DATA.contact.social.X.url}
            target="_blank"
            rel="noopener"
            className="control button-secondary"
          >
            <Icons.x aria-hidden className="size-3.5" />
            Message me on X
          </a>
        </div>
      </div>
    </section>
  );
}

function AdjacentLink({
  post,
  direction,
}: {
  post: BlogPost;
  direction: "older" | "newer";
}) {
  const older = direction === "older";
  return (
    <Link
      href={`/blog/${post.slug}/`}
      rel={older ? "prev" : "next"}
      className={cn("adjacent", !older && "adjacent-newer")}
    >
      <span>{older ? "Older post" : "Newer post"}</span>
      <span className="adjacent-title">{post.metadata.title}</span>
    </Link>
  );
}

export function PostNavigation({
  newer,
  older,
}: {
  newer: BlogPost | null;
  older: BlogPost | null;
}) {
  if (!newer && !older) return null;
  return (
    <nav aria-label="More posts" className="adjacent-posts">
      {older && <AdjacentLink post={older} direction="older" />}
      {newer && <AdjacentLink post={newer} direction="newer" />}
    </nav>
  );
}
