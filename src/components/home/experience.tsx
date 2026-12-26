import { Logo } from "@/components/logo";
import { DATA } from "@/data/resume";
import { Track } from "./track";
import "./experience.css";

/** Roles from here on are set smaller. */
const OLDER = 5;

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
            >
              <Logo
                src={"logoUrl" in role ? role.logoUrl : undefined}
                name={role.company}
              />
              <p className="when">
                {role.start} to {role.end === "Present" ? "now" : role.end}
              </p>
              <div className="under">
                <h3 className="display">{role.title}</h3>
                <p className="where">
                  <a href={role.href}>{role.company}</a>
                  {role.badges[0] === "Internship" && ", internship"}
                  {role.badges[0] === "Assistantship" && ", assistantship"}
                </p>
                <p className="place">
                  {role.location.replace(" [Remote]", ", remote")}
                </p>
                <p className="what">{role.points.join(" ")}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Track>
  );
}
