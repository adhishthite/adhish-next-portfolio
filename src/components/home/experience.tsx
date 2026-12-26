import { CaretDown } from "@phosphor-icons/react/ssr";
import { Logo } from "@/components/logo";
import { DATA } from "@/data/resume";
import type { WorkEntry } from "@/data/types";
import { formatRange } from "@/lib/dates";
import "./resume.css";

const work: readonly WorkEntry[] = DATA.work;

function bullets(description: string): string[] {
  return description
    .split("\n")
    .map((line) => line.replace(/^\s*•\s*/, "").trim())
    .filter(Boolean);
}

function Node({ entry }: { entry: WorkEntry }) {
  return (
    <span className="timeline-node" data-timeline-node>
      <Logo
        src={entry.logoUrl}
        name={entry.company}
        scale={entry.logoScale}
        size={entry.compact ? 34 : 46}
      />
    </span>
  );
}

function Dates({ entry }: { entry: WorkEntry }) {
  return (
    <p className="timeline-dates">{formatRange(entry.start, entry.end)}</p>
  );
}

function Role({ entry }: { entry: WorkEntry }) {
  return (
    <>
      <Node entry={entry} />
      <Dates entry={entry} />
      <div className="timeline-body">
        <h3>{entry.heading ?? entry.company}</h3>
        <p>{entry.note ?? entry.title}</p>
      </div>
    </>
  );
}

function CompactRole({ entry }: { entry: WorkEntry }) {
  const internship = entry.badges.includes("Internship");
  return (
    <details>
      <summary className="timeline-row">
        <Node entry={entry} />
        <Dates entry={entry} />
        <div className="timeline-body">
          <h3>
            {entry.heading ?? entry.company}, {entry.title}
            {internship && " (internship)"}
            <CaretDown aria-hidden className="timeline-caret" />
          </h3>
        </div>
      </summary>
      <div className="timeline-details">
        <p>{entry.location}</p>
        <ul>
          {bullets(entry.description).map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
    </details>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="wrap resume-section"
    >
      <h2 id="experience-title" className="section-title">
        Experience
      </h2>
      {/*
        Hooks for motion: [data-timeline] is the list, [data-timeline-line]
        draws down it (scale it on the Y axis, origin top), and each
        [data-timeline-item] carries a [data-timeline-node] on the line.
      */}
      <div className="timeline" data-timeline>
        <span aria-hidden className="timeline-line" data-timeline-line />
        <ol>
          {work.map((entry) => (
            <li
              key={`${entry.company}-${entry.start}`}
              className={
                entry.compact ? "timeline-item compact" : "timeline-item"
              }
              data-timeline-item
            >
              {entry.compact ? (
                <CompactRole entry={entry} />
              ) : (
                <div className="timeline-row">
                  <Role entry={entry} />
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
