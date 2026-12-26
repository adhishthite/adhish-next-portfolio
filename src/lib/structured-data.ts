import type { BlogPost } from "@/data/blog";
import { MEDIUM_PROFILE_URL } from "@/data/medium";
import { CURRENT_ROLE, DATA, type Project } from "@/data/resume";
import { postShareImage } from "./og";

/**
 * schema.org nodes. The person and the site have stable @ids so every page
 * points at the same two entities instead of describing them again.
 */
type Node = Record<string, unknown>;

const PERSON_ID = `${DATA.url}/#person`;
const SITE_ID = `${DATA.url}/#website`;

export function jsonLd(...nodes: Node[]): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": nodes,
  }).replace(/</g, "\\u003c");
}

export function personNode(): Node {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: DATA.name,
    url: `${DATA.url}/`,
    image: `${DATA.url}${DATA.avatarUrl}`,
    description: DATA.description,
    jobTitle: CURRENT_ROLE.title,
    worksFor: {
      "@type": "Organization",
      name: CURRENT_ROLE.company,
      url: CURRENT_ROLE.href,
    },
    homeLocation: { "@type": "Place", name: DATA.location },
    alumniOf: DATA.education.map((entry) => ({
      "@type": "CollegeOrUniversity",
      name: entry.school,
      url: entry.href,
    })),
    knowsAbout: DATA.expertise.flatMap((area) => [area.title, ...area.items]),
    sameAs: [...Object.values(DATA.contact.social), MEDIUM_PROFILE_URL],
  };
}

export function websiteNode(): Node {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    url: `${DATA.url}/`,
    name: DATA.name,
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
  };
}

export function profilePageNode(): Node {
  return {
    "@type": "ProfilePage",
    "@id": `${DATA.url}/#page`,
    url: `${DATA.url}/`,
    isPartOf: { "@id": SITE_ID },
    mainEntity: { "@id": PERSON_ID },
  };
}

function breadcrumbs(items: [name: string, path: string][]): Node {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${DATA.url}${path}`,
    })),
  };
}

export function blogNodes(posts: BlogPost[]): Node[] {
  return [
    {
      "@type": "Blog",
      "@id": `${DATA.url}/blog/#blog`,
      url: `${DATA.url}/blog/`,
      name: `Writing by ${DATA.name}`,
      isPartOf: { "@id": SITE_ID },
      author: { "@id": PERSON_ID },
      blogPost: posts.map((post) => ({
        "@type": "BlogPosting",
        headline: post.metadata.title,
        url: `${DATA.url}/blog/${post.slug}/`,
        datePublished: post.metadata.publishedAt,
      })),
    },
    breadcrumbs([
      ["Home", "/"],
      ["Writing", "/blog/"],
    ]),
  ];
}

export function postNodes(post: BlogPost, project?: Project): Node[] {
  const url = `${DATA.url}/blog/${post.slug}/`;
  const { title, publishedAt, summary, ogImage } = post.metadata;
  const nodes: Node[] = [
    {
      "@type": "BlogPosting",
      "@id": `${url}#post`,
      headline: title,
      description: summary,
      datePublished: publishedAt,
      dateModified: publishedAt,
      image: `${DATA.url}${postShareImage(post.slug, ogImage).url}`,
      url,
      mainEntityOfPage: url,
      inLanguage: "en",
      timeRequired: `PT${post.readingTime}M`,
      isPartOf: { "@id": `${DATA.url}/blog/#blog` },
      author: { "@id": PERSON_ID },
      publisher: { "@id": PERSON_ID },
      ...(project && { about: { "@id": `${url}#project` } }),
    },
    breadcrumbs([
      ["Home", "/"],
      ["Writing", "/blog/"],
      [title, `/blog/${post.slug}/`],
    ]),
  ];
  if (project) {
    const repository = project.links.find((l) =>
      l.href.startsWith("https://github.com/"),
    );
    nodes.push({
      "@type": repository ? "SoftwareSourceCode" : "WebApplication",
      "@id": `${url}#project`,
      name: project.title,
      description: project.description,
      url: project.links[0].href,
      ...(repository
        ? {
            codeRepository: repository.href,
            programmingLanguage: project.stack[0],
          }
        : { applicationCategory: "UtilitiesApplication" }),
      author: { "@id": PERSON_ID },
    });
  }
  return nodes;
}
