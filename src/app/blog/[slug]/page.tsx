import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote, type MDXRemoteProps } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { createCssVariablesTheme } from "shiki";
import { TableOfContents } from "@/components/blog/table-of-contents";
import { createMdxComponents } from "@/components/mdx-components";
import { getAdjacentPosts, getBlogPosts, getPost } from "@/data/blog";
import { DATA, projectFor } from "@/data/resume";
import { formatDate } from "@/lib/dates";
import { postShareImage } from "@/lib/og";
import { getLocalImageSize, rehypeImageSize } from "@/lib/rehype-image-size";
import { remarkMermaid } from "@/lib/remark-mermaid";
import { jsonLd, postNodes } from "@/lib/structured-data";
import "../article.css";

type Params = Promise<{ slug: string }>;

/** Only slugs from content/ exist; anything else is a static 404. */
export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

/** Token colours are CSS variables, mapped to the site's own in article.css. */
const codeTheme = createCssVariablesTheme({ variablePrefix: "--shiki-" });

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

const mdxOptions: MdxOptions = {
  remarkPlugins: [remarkMermaid, remarkGfm],
  rehypePlugins: [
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
    [
      rehypePrettyCode,
      {
        theme: codeTheme,
        keepBackground: false,
        defaultLang: { block: "plaintext" },
      },
    ],
  ],
};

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

/** The picture runs past the text column, up to these sizes. */
const HERO_WIDTH = 960;
const MAX_HERO_HEIGHT = 560;

function HeroImage({ src, alt }: { src: string; alt: string }) {
  const size = getLocalImageSize(src);
  if (!size) return null;
  const display = Math.round(
    Math.min(HERO_WIDTH, (MAX_HERO_HEIGHT * size.width) / size.height),
  );
  return (
    <Image
      className="post-hero"
      src={src}
      alt={alt}
      width={size.width}
      height={size.height}
      priority
      sizes={`(min-width: ${display + 40}px) ${display}px, 100vw`}
      style={{ maxWidth: display }}
    />
  );
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const { newer, older } = await getAdjacentPosts(slug);
  const { title, publishedAt, summary, image } = post.metadata;
  const project = projectFor(slug);
  // Skip the hero when the post body already shows the same image.
  const showHero = Boolean(image) && !post.content.includes(image as string);
  const hasToc = post.headings.length >= 3;

  return (
    <main id="main" className="wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(...postNodes(post, project)),
        }}
      />
      <article className="post">
        <header>
          <h1 className="display">{title}</h1>
          <div className="byline">
            <Image src={DATA.avatarUrl} alt="" width={96} height={128} />
            <p>
              {DATA.name}
              <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
              <span>{post.readingTime} min read</span>
            </p>
          </div>
          <div className="lead-in">
            {summary && <p>{summary}</p>}
            {project && (
              <div className="links">
                {project.links.map((link) => (
                  <a key={link.href} href={link.href}>
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </header>

        {showHero && <HeroImage src={image as string} alt="" />}

        {hasToc && <TableOfContents headings={post.headings} />}

        <div id="post-body" className="article">
          <MDXRemote
            source={post.content}
            components={createMdxComponents({ leadImage: image })}
            options={{ mdxOptions }}
          />
        </div>

        <nav className="neighbours" aria-label="More posts">
          {newer && (
            <Link href={`/blog/${newer.slug}/`} rel="next">
              <span>Newer post</span>
              <strong className="display">{newer.metadata.title}</strong>
            </Link>
          )}
          {older && (
            <Link href={`/blog/${older.slug}/`} rel="prev">
              <span>Older post</span>
              <strong className="display">{older.metadata.title}</strong>
            </Link>
          )}
        </nav>
      </article>
    </main>
  );
}
