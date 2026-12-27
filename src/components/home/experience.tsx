import { DATA } from "@/data/resume";
import { Row, Run } from "./run";

const EARLIER_FROM = "2013";

/** Every year a row can roll the rail to, in row order. */
const years = [
  ...new Set([...DATA.work.map((role) => role.year), EARLIER_FROM]),
];

function YearStrip() {
  return (
    <div aria-hidden className="year-window">
      <div className="year-strip">
        {years.map((year) => (
          <span key={year}>{year}</span>
        ))}
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <Run id="experience" name="Experience" rail={<YearStrip />}>
      {DATA.work.map((role, index) => (
        <Row
          key={role.id}
          id={role.id}
          date={role.period}
          title={role.company}
          note={role.note}
          year={role.year}
          featured={index === 0}
          lead={index === 0}
        >
          <div className="panel">
            <div className="panel-text">
              <p className="panel-quiet">
                {role.dates}, {role.location}
              </p>
              <ul className="panel-list">
                {role.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </div>
        </Row>
      ))}
      <Row
        id="earlier-roles"
        date={`${EARLIER_FROM} to 2019`}
        title="Earlier roles"
        note="Gemini Data, Welch Labs, Zuora, UNC Charlotte, Accenture, TRDDC"
        year={EARLIER_FROM}
      >
        <div className="panel">
          <ul className="panel-text panel-list">
            {DATA.earlierRoles.map((role) => (
              <li key={role.company}>
                <strong>{role.company}</strong> ({role.period}): {role.title}.{" "}
                {role.summary}
              </li>
            ))}
          </ul>
        </div>
      </Row>
    </Run>
  );
}
