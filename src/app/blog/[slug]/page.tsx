import { CaretLeft } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote, type MDXRemoteProps } from "next-mdx-remote/rsc";
import rehypePrettyCode, {
  type Options as PrettyCodeOptions,
} from "rehype-pretty-code";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import { ViewTransition } from "react";
import remarkGfm from "remark-gfm";
import { PostNavigation } from "@/components/blog/post-navigation";
import {
  TableOfContents,
  TableOfContentsFold,
} from "@/components/blog/table-of-contents";
import {
  ARTICLE_WIDTH,
  createMdxComponents,
} from "@/components/mdx-components";
import { LazyMermaid } from "@/components/mermaid-loader";
import { getAdjacentPosts, getBlogPosts, getPost } from "@/data/blog";
import { DATA } from "@/data/resume";
import { codeTheme } from "@/lib/code-theme";
import { postShareImage } from "@/lib/og";
import { getLocalImageSize, rehypeImageSize } from "@/lib/rehype-image-size";
import { remarkMermaid } from "@/lib/remark-mermaid";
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
    alternates: { canonical: url },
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

/** Lead image: natural aspect ratio, narrowed so it never exceeds MAX_HERO_HEIGHT. */
const MAX_HERO_HEIGHT = 520;

function HeroImage({ src, alt }: { src: string; alt: string }) {
  const size = getLocalImageSize(src);
  if (!size) return null;
  const display = Math.round(
    Math.min(ARTICLE_WIDTH, (MAX_HERO_HEIGHT * size.width) / size.height),
  );
  return (
    <div className="post-hero">
      <Image
        src={src}
        alt={alt}
        width={size.width}
        height={size.height}
        priority
        sizes={`(min-width: 768px) ${display}px, 100vw`}
        style={{ maxWidth: display }}
      />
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

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    datePublished: publishedAt,
    dateModified: publishedAt,
    description: summary,
    image: new URL(postShareImage(slug, ogImage).url, DATA.url).toString(),
    url: `${DATA.url}/blog/${slug}/`,
    mainEntityOfPage: `${DATA.url}/blog/${slug}/`,
    author: { "@type": "Person", name: DATA.name, url: DATA.url },
  };

  return (
    <main id="main" className="shell inner">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Link href="/blog/" className="back-link">
        <CaretLeft aria-hidden weight="bold" />
        All writing
      </Link>
      <article>
        <ViewTransition name={`post-${slug}`} share="post-title" default="none">
          <h1 className="page-title">{title}</h1>
        </ViewTransition>
        <p className="page-meta">
          <time dateTime={publishedAt}>
            {formatDate(publishedAt, {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </time>
          , {post.readingTime} min read
        </p>

        <div className="post-layout">
          <div>
            {post.headings.length >= 4 && (
              <TableOfContentsFold headings={post.headings} />
            )}
            {showHero && <HeroImage src={image as string} alt={title} />}
            <div id="post-body" className="article prose max-w-none">
              <MDXRemote
                source={post.content}
                components={createMdxComponents({ leadImage: image, mermaid })}
                options={{
                  mdxOptions: hasMermaid ? mdxOptionsWithMermaid : mdxOptions,
                }}
              />
            </div>
          </div>
          {hasToc && (
            <aside>
              <TableOfContents headings={post.headings} />
            </aside>
          )}
        </div>
      </article>
      <PostNavigation newer={newer} older={older} />
    </main>
  );
}
