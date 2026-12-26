import Link from "next/link";
import { ProjectMedia } from "@/components/project-media";
import { DATA } from "@/data/resume";
import type { Project, ProjectBenchmark } from "@/data/types";
import "./projects.css";

const projects: readonly Project[] = DATA.projects;

function TitleLink({ project }: { project: Project }) {
  const external = project.href.startsWith("http");
  return (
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
}

function ExtraLinks({ title, links }: { title: string; links: Project["links"] }) {
  if (links.length === 0) return null;
  return (
    <ul className="project-links">
      {links.map((link) => (
        <li key={link.href} className="card-extra">
          <a
            href={link.href}
            target="_blank"
            rel="noopener"
            className="text-link inline-flex min-h-8 items-center"
          >
            {link.label}
            <span className="sr-only">: {title}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Bars in proportion to the measured times. */
function Benchmark({ benchmark }: { benchmark: ProjectBenchmark }) {
  const slowest = Math.max(...benchmark.runs.map((run) => run.ms));
  return (
    <div className="bench" data-benchmark>
      <p>{benchmark.label}</p>
      <ul>
        {benchmark.runs.map((run) => (
          <li key={run.tool}>
            <span>{run.tool}</span>
            <span aria-hidden className="bench-track">
              <span
                className="bench-bar"
                data-bar
                style={{ transform: `scaleX(${run.ms / slowest})` }}
              />
            </span>
            <span className="tabular-nums">{run.value}</span>
          </li>
        ))}
      </ul>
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
            <ProjectMedia
              project={project}
              sizes="(min-width: 850px) min(41vw, 600px), 88vw"
            />
            <TitleLink project={project} />
            <p>{project.description}</p>
            {project.benchmark && <Benchmark benchmark={project.benchmark} />}
            <ExtraLinks title={project.title} links={project.links} />
          </article>
        ))}
      </div>

      <article className="card project-wide">
        <ProjectMedia
          project={third}
          sizes="(min-width: 850px) min(31vw, 450px), 66vw"
          className="media-panel"
        />
        <div>
          <TitleLink project={third} />
          <p>{third.description}</p>
          <ExtraLinks title={third.title} links={third.links} />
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
