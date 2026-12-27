import { DATA } from "@/data/resume";
import { Row, Run } from "./run";

export function Education() {
  return (
    <Run id="education" name="Education">
      {DATA.education.map((school) => (
        <Row
          key={school.id}
          id={school.id}
          date={school.period}
          title={school.school}
          note={school.degree}
        >
          <div className="panel">
            <p className="panel-text">
              {school.fullName}, {school.place}. {school.degree}.
            </p>
          </div>
        </Row>
      ))}
    </Run>
  );
}
