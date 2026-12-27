import Image from "next/image";
import Link from "next/link";
import { DATA, type Project, type ProjectLink } from "@/data/resume";
import { Row, Run } from "./run";
import { ShowAll } from "./show-all";

/** Rows shown on phones before "Show all". Keep in sync with site.css. */
const PHONE_ROWS = 5;

function PanelLink({ link }: { link: ProjectLink }) {
  return link.href.startsWith("/") ? (
    <Link href={link.href}>{link.label}</Link>
  ) : (
    <a href={link.href} target="_blank" rel="noopener noreferrer">
      {link.label}
    </a>
  );
}

function Benchmark({ label, results }: NonNullable<Project["benchmark"]>) {
  const slowest = Math.max(...results.map((result) => result.ms));
  return (
    <div className="bench">
      <table>
        <caption>{label}</caption>
        <tbody>
          {results.map((result) => (
            <tr key={result.name}>
              <th scope="row">{result.name}</th>
              <td aria-hidden>
                <div className="bench-track">
                  <div
                    className="bench-bar"
                    style={{ width: `${(result.ms / slowest) * 100}%` }}
                  />
                </div>
              </td>
              <td>{result.display}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Projects() {
  const extra = DATA.projects.slice(PHONE_ROWS).map((project) => project.id);
  return (
    <Run
      id="projects"
      name="Projects"
      after={<ShowAll count={DATA.projects.length} extraIds={extra} />}
    >
      {DATA.projects.map((project, index) => (
        <Row
          key={project.id}
          id={project.id}
          date={project.date}
          title={project.title}
          note={project.note}
          featured={project.featured}
          lead={index === 0}
        >
          <div
            className="panel"
            data-media={project.image || project.benchmark ? true : undefined}
          >
            <div className="panel-text">
              <p>{project.body}</p>
              {project.detail && (
                <p className="panel-quiet">{project.detail}</p>
              )}
              <div className="panel-links">
                {project.links.map((link) => (
                  <PanelLink key={link.href} link={link} />
                ))}
              </div>
            </div>
            {project.benchmark && <Benchmark {...project.benchmark} />}
            {project.image && (
              <figure className="panel-media">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  sizes="(max-width: 680px) 100vw, 420px"
                />
                <figcaption>{project.image.caption}</figcaption>
              </figure>
            )}
          </div>
        </Row>
      ))}
    </Run>
  );
}
