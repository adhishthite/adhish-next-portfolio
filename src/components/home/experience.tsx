import { DATA } from "@/data/resume";
import { Track } from "./track";
import "./experience.css";

/** Roles from here on show one line of detail. */
const OLDER = 5;

const kind = (badge?: string) =>
  badge === "Ambassador" ? "community" : badge ? "study" : "job";

export function Experience() {
  return (
    <Track>
      <h2 id="work-title" className="display section-title">
        Experience
      </h2>
      <div className="track">
        <div className="axis" />
        <ol>
          {DATA.work.map((role, i) => (
            <li
              key={`${role.company} ${role.start}`}
              className={i < OLDER ? "role-item" : "role-item older"}
              data-kind={kind(role.badges[0])}
            >
              <svg className="branch" viewBox="0 0 56 40" aria-hidden="true">
                <path d="M0 0C28 0 20 39 56 39" />
              </svg>
              <h3 className="display">{role.title}</h3>
              <p className="where">
                <a href={role.href}>{role.company}</a>
                {role.badges[0] === "Internship" && ", internship"}
                {role.badges[0] === "Assistantship" && ", assistantship"}
              </p>
              <p className="when">
                {role.start} to {role.end === "Present" ? "now" : role.end},{" "}
                {role.location.replace(" [Remote]", ", remote")}
              </p>
              <p className="what">
                {(i < OLDER ? role.points : role.points.slice(0, 1)).join(" ")}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Track>
  );
}
