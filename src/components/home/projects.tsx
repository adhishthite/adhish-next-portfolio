import Image from "next/image";
import Link from "next/link";
import { PROJECTS, type Project } from "@/data/resume";
import { getLocalImageSize } from "@/lib/rehype-image-size";
import { BenchmarkRace } from "./benchmark-race";
import "./projects.css";

/** The first three get the most room. */
const LEADS = 3;

function Shot({ project, sizes }: { project: Project; sizes: string }) {
  if (!project.image) return null;
  const size = getLocalImageSize(project.image.src);
  return (
    <div className="shot">
      <Image
        src={project.image.src}
        alt={project.image.alt}
        width={size?.width}
        height={size?.height}
        sizes={sizes}
      />
    </div>
  );
}

function Words({ project }: { project: Project }) {
  return (
    <div className="words">
      <h3 className="display">{project.title}</h3>
      <p>{project.description}</p>
      <div className="links">
        {project.links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
        {project.post && (
          <Link href={`/blog/${project.post}/`}>{project.postLabel}</Link>
        )}
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="projects wrap" aria-labelledby="projects-title">
      <h2 id="projects-title" className="display section-title">
        Projects
      </h2>
      <div className="leads">
        {PROJECTS.slice(0, LEADS).map((project) => (
          <article key={project.slug} className={`lead lead-${project.slug}`}>
            {project.slug === "ocloc" ? (
              <BenchmarkRace />
            ) : (
              <Shot
                project={project}
                sizes="(min-width: 68.75rem) 50rem, 100vw"
              />
            )}
            <Words project={project} />
          </article>
        ))}
      </div>
      <div className="more">
        {PROJECTS.slice(LEADS).map((project) => (
          <article key={project.slug}>
            {project.image ? (
              <Shot
                project={project}
                sizes="(min-width: 48rem) 40rem, 100vw"
              />
            ) : (
              <pre className="shot snippet">
                <code>{`const cacheId = await jina.read(ctx, {
  url: "https://example.com/article",
  apiKey: userApiKey,
  outputFormat: "markdown",
});`}</code>
              </pre>
            )}
            <Words project={project} />
          </article>
        ))}
      </div>
    </section>
  );
}
