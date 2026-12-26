import { Logo } from "@/components/logo";
import { DATA } from "@/data/resume";
import type { EducationEntry } from "@/data/types";
import "./resume.css";

const education: readonly EducationEntry[] = DATA.education;

export function Education() {
  const newestFirst = [...education].sort((a, b) => b.end.localeCompare(a.end));
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="wrap resume-section"
    >
      <h2 id="education-title" className="section-title">
        Education
      </h2>
      <ol className="schools">
        {newestFirst.map((entry) => (
          <li key={entry.school} className="timeline-row">
            <span className="timeline-node">
              <Logo
                src={entry.logoUrl}
                name={entry.school}
                scale={entry.logoScale}
                size={46}
              />
            </span>
            <p className="timeline-dates">
              {entry.start}–{entry.end}
            </p>
            <div className="timeline-body">
              <h3>{entry.school}</h3>
              <p>{entry.degree}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
