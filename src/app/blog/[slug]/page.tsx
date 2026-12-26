import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote, type MDXRemoteProps } from "next-mdx-remote/rsc";
import { ViewTransition } from "react";
import rehypePrettyCode, {
  type Options as PrettyCodeOptions,
} from "rehype-pretty-code";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import {
  AuthorCard,
  Avatar,
  PostNavigation,
} from "@/components/blog/post-footer";
import { ReadingProgress } from "@/components/blog/reading-progress";
import {
  TableOfContents,
  TableOfContentsDisclosure,
} from "@/components/blog/table-of-contents";
import { createMdxComponents } from "@/components/mdx-components";
import { LazyMermaid } from "@/components/mermaid-loader";
import { getAdjacentPosts, getBlogPosts, getPost } from "@/data/blog";
import { CURRENT_ROLE, DATA } from "@/data/resume";
import { codeTheme } from "@/lib/code-theme";
import { morphName } from "@/lib/morph";
import { postShareImage } from "@/lib/og";
import { getLocalImageSize, rehypeImageSize } from "@/lib/rehype-image-size";
import { remarkMermaid } from "@/lib/remark-mermaid";
import { PERSON_ID } from "@/lib/structured-data";
import { formatDate } from "@/lib/utils";
import "../article.css";

type Params = Promise<{ slug: string }>;

/** Only slugs from content/ exist; anything else is a static 404. */
export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

const prettyCodeOptions: PrettyCodeOptions = {
  theme: codeTheme,
  keepBackground: false,
  defaultLang: { block: "plaintext" },
};

/**
 * rehype-raw rebuilds the tree and drops `node.data`, which is where the code
 * fence meta (```json title="x.json") lives. Copy it to a property first;
 * rehype-pretty-code reads `properties.metastring` as a fallback.
 */
function rehypePreserveCodeMeta() {
  type Node = {
    tagName?: string;
    data?: { meta?: string };
    properties?: Record<string, unknown>;
    children?: Node[];
  };
  const walk = (node: Node) => {
    if (node.tagName === "code" && node.data?.meta && node.properties) {
      node.properties.metastring = node.data.meta;
    }
    node.children?.forEach(walk);
  };
  return (tree: Node) => walk(tree);
}

type MdxOptions = NonNullable<MDXRemoteProps["options"]>["mdxOptions"];

const rehypePlugins: NonNullable<MdxOptions>["rehypePlugins"] = [
  rehypePreserveCodeMeta,
  [
    rehypeRaw,
    {
      passThrough: [
        "mdxJsxFlowElement",
        "mdxJsxTextElement",
        "mdxFlowExpression",
        "mdxTextExpression",
      ],
    },
  ],
  rehypeSlug,
  rehypeImageSize,
  [rehypePrettyCode, prettyCodeOptions],
];

const mdxOptions: MdxOptions = {
  remarkPlugins: [remarkGfm],
  rehypePlugins,
};

const mdxOptionsWithMermaid: MdxOptions = {
  remarkPlugins: [remarkMermaid, remarkGfm],
  rehypePlugins,
};

const MERMAID_PATTERN =
  /(?:```|~~~)\s*mermaid\b|language-mermaid|data-mermaid-chart|data-language=["']mermaid/;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Not found" };

  const { title, publishedAt, summary, ogImage } = post.metadata;
  const url = `/blog/${slug}/`;
  const shareImage = { ...postShareImage(slug, ogImage), alt: title };

  return {
    title,
    description: summary,
    alternates: {
      canonical: url,
      types: {
        "application/rss+xml": [{ url: "/rss.xml", title: DATA.name }],
      },
    },
    openGraph: {
      title,
      description: summary,
      type: "article",
      url,
      publishedTime: publishedAt,
      authors: [DATA.url],
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: summary,
      creator: "@xadhish",
      images: [shareImage.url],
    },
  };
}

/** Hero frame: natural aspect ratio, narrowed so it never exceeds MAX_HERO_HEIGHT. */
const HERO_WIDTH = 704;
const MAX_HERO_HEIGHT = 560;

function HeroImage({
  src,
  alt,
  slug,
}: {
  src: string;
  alt: string;
  slug: string;
}) {
  const size = getLocalImageSize(src);
  if (!size) return null;
  const display = Math.round(
    Math.min(HERO_WIDTH, (MAX_HERO_HEIGHT * size.width) / size.height),
  );
  return (
    <div className="post-hero">
      <ViewTransition {...morphName("art", slug)}>
        <Image
          src={src}
          alt={alt}
          width={size.width}
          height={size.height}
          preload
          sizes={`(min-width: 850px) ${display}px, 90vw`}
          style={{ maxWidth: display }}
        />
      </ViewTransition>
    </div>
  );
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const { newer, older } = await getAdjacentPosts(slug);
  const { title, publishedAt, summary, image, ogImage } = post.metadata;
  // Skip the hero when the post body already shows the same image.
  const showHero = Boolean(image) && !post.content.includes(image as string);
  const hasToc = post.headings.length >= 2;
  const hasMermaid = MERMAID_PATTERN.test(post.content);
  const mermaid = hasMermaid ? LazyMermaid : undefined;

  const url = `${DATA.url}/blog/${slug}/`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: title,
      datePublished: publishedAt,
      dateModified: publishedAt,
      description: summary,
      image: new URL(postShareImage(slug, ogImage).url, DATA.url).toString(),
      url,
      mainEntityOfPage: url,
      author: {
        "@type": "Person",
        "@id": PERSON_ID,
        name: DATA.name,
        url: DATA.url,
      },
      publisher: { "@id": PERSON_ID },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        ["Home", `${DATA.url}/`],
        ["Writing", `${DATA.url}/blog/`],
        [title, url],
      ].map(([name, item], index) => ({
        "@type": "ListItem",
        position: index + 1,
        name,
        item,
      })),
    },
  ];

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ReadingProgress targetId="post-body" />

      <article>
        <header className="post-head">
          <div className="wrap post-columns">
            <div className="post-main">
              <Link href="/blog/" className="control text-link !justify-start">
                All writing
              </Link>
              <ViewTransition {...morphName("title", slug)}>
                <h1>{title}</h1>
              </ViewTransition>
              {summary && <p className="post-summary">{summary}</p>}
              <div className="byline">
                <Avatar size={44} />
                <p className="byline-name">
                  <strong>{DATA.name}</strong>
                  <span>
                    {CURRENT_ROLE.title} at {CURRENT_ROLE.company}
                  </span>
                </p>
                <p className="post-date">
                  <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
                  <span>{post.readingTime} min read</span>
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="wrap post-columns post-content">
          <div className="post-main">
            {showHero && (
              <HeroImage src={image as string} alt={title} slug={slug} />
            )}
            {post.headings.length >= 4 && (
              <TableOfContentsDisclosure headings={post.headings} />
            )}
            <div id="post-body" className="article prose max-w-none">
              <MDXRemote
                source={post.content}
                components={createMdxComponents({
                  leadImage: image,
                  mermaid,
                  morphSlug: showHero ? undefined : slug,
                })}
                options={{
                  mdxOptions: hasMermaid ? mdxOptionsWithMermaid : mdxOptions,
                }}
              />
            </div>
          </div>

          {hasToc && (
            <aside className="post-rail">
              <div>
                <TableOfContents headings={post.headings} />
              </div>
            </aside>
          )}

          <footer className="post-main post-foot">
            <AuthorCard />
            <PostNavigation newer={newer} older={older} />
          </footer>
        </div>
      </article>
    </main>
  );
}
