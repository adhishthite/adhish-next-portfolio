import Link from "next/link";
import { ViewTransition } from "react";
import { ProjectMedia } from "@/components/project-media";
import { DATA } from "@/data/resume";
import type { Project, ProjectBenchmark } from "@/data/types";
import { morphName, postSlug } from "@/lib/morph";
import "./projects.css";

const projects: readonly Project[] = DATA.projects;

function TitleLink({ project }: { project: Project }) {
  const external = project.href.startsWith("http");
  const slug = postSlug(project.href);
  const heading = (
    <h3 className="card-title">
      <Link
        href={project.href}
        className="card-link"
        {...(external && { target: "_blank", rel: "noopener" })}
      >
        {project.title}
      </Link>
    </h3>
  );
  if (!slug) return heading;
  return (
    <ViewTransition {...morphName("title", slug)}>{heading}</ViewTransition>
  );
}

function ExtraLinks({ project }: { project: Project }) {
  if (project.links.length === 0) return null;
  return (
    <ul className="project-links">
      {project.links.map((link) => {
        const className = "text-link inline-flex min-h-8 items-center";
        return (
          <li key={link.href} className="card-extra">
            {link.href.startsWith("http") ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener"
                className={className}
              >
                {link.label}
                <span className="sr-only">: {project.title}</span>
              </a>
            ) : (
              <Link href={link.href} className={className}>
                {link.label}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** The measured times as bars in proportion, standing in for a picture. */
function Benchmark({ benchmark }: { benchmark: ProjectBenchmark }) {
  const slowest = Math.max(...benchmark.runs.map((run) => run.ms));
  return (
    <div className="media-frame bench" data-media-frame>
      <div className="bench-card" data-motion="chart">
        <p className="bench-label">{benchmark.label}</p>
        <p className="bench-detail">{benchmark.detail}</p>
        <ul>
          {benchmark.runs.map((run) => (
            <li key={run.tool}>
              <span>{run.tool}</span>
              <span aria-hidden className="bench-track">
                <span
                  className="bench-bar"
                  data-bar={run.ms}
                  style={{ width: `${(run.ms / slowest) * 100}%` }}
                />
              </span>
              <span>{run.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Projects() {
  const [first, second, third, ...rest] = projects;
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="wrap projects"
    >
      <div className="section-head">
        <h2 id="projects-title" className="section-title">
          Projects
        </h2>
        <a
          href={DATA.contact.social.GitHub.url}
          target="_blank"
          rel="noopener"
          className="control font-[580]"
        >
          GitHub
        </a>
      </div>

      <div className="showcase">
        {[first, second].map((project) => (
          <article key={project.title} className="card">
            {project.benchmark ? (
              <Benchmark benchmark={project.benchmark} />
            ) : (
              <ProjectMedia
                project={project}
                motion="settle"
                sizes="(min-width: 850px) min(41vw, 600px), 88vw"
              />
            )}
            <TitleLink project={project} />
            <p>{project.description}</p>
            <ExtraLinks project={project} />
          </article>
        ))}
      </div>

      <article className="card project-wide">
        <ProjectMedia
          project={third}
          motion="rise"
          sizes="(min-width: 850px) min(31vw, 450px), 66vw"
          className="media-panel"
          morphTo={postSlug(third.href)}
        />
        <div>
          <TitleLink project={third} />
          <p>{third.description}</p>
          <ExtraLinks project={third} />
        </div>
      </article>

      <ul>
        {rest.map((project) => (
          <li key={project.title} className="card project-row">
            <TitleLink project={project} />
            <p>{project.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
