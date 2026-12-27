import { getLocalImageSize } from "@/lib/rehype-image-size";

/**
 * URLs for generated Open Graph images. The route handlers live under
 * src/app/og/. Paths are relative; metadataBase in the root layout makes them
 * absolute.
 */
export function siteOgImage(): string {
  return "/og/site.png";
}

export function postOgImage(slug: string): string {
  return `/og/blog/${slug}.png`;
}

/**
 * The image a post is shared with: its `ogImage`, else the generated title
 * card. The `image` field is deliberately not a fallback, since artwork can be
 * several megabytes and any shape.
 */
export function postShareImage(
  slug: string,
  ogImage?: string,
): { url: string; width?: number; height?: number } {
  if (!ogImage) return { url: postOgImage(slug), width: 1200, height: 630 };
  return { url: ogImage, ...getLocalImageSize(ogImage) };
}
