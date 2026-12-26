/**
 * Names that let a project or post picture and title on one page morph into
 * the same thing on the post page. A name may appear only once per page.
 */

/** The slug when `href` is a post on this site */
export function postSlug(href: string): string | undefined {
  return href.match(/^\/blog\/([^/]+)\/$/)?.[1];
}

export function morphName(kind: "art" | "title", slug: string) {
  return {
    name: `post-${kind}-${slug}`,
    share: kind === "art" ? "morph" : "morph-title",
    default: "none",
  };
}
