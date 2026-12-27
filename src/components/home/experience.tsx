import Image from "next/image";
import { DATA, type Job, type Role } from "@/data/resume";
import { PanelLinks } from "./panel-links";
import { Row, Run } from "./run";

const EARLIER_FROM = "2013";

/** Every year a row can roll the rail to, in row order. */
const years = [...new Set([...DATA.work.map((job) => job.year), EARLIER_FROM])];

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

/** Decorative: the company name is always beside it. */
function Logo({ src }: { src: string }) {
  return <Image src={src} alt="" width={28} height={28} className="logo" />;
}

/** The older companies share one row, so their logos share one space. */
function LogoGroup() {
  const logos = DATA.earlierRoles.flatMap((role) => role.logo ?? []);
  return (
    <span className="logo-group">
      {logos.slice(0, 4).map((src) => (
        <Logo key={src} src={src} />
      ))}
    </span>
  );
}

function Duties({ role }: { role: Role }) {
  return (
    <>
      <ul className="panel-list">
        {role.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
      {role.links && <PanelLinks links={role.links} />}
    </>
  );
}

/** Roles are named only when there is more than one to tell apart. */
function JobDetail({ job }: { job: Job }) {
  if (job.roles.length === 1) {
    const [role] = job.roles;
    return (
      <>
        <p className="panel-quiet">
          {role.dates}, {job.location}
        </p>
        <Duties role={role} />
      </>
    );
  }
  return (
    <>
      <p className="panel-quiet">{job.location}</p>
      {job.roles.map((role) => (
        <section key={role.title} className="panel-role">
          <h3>{role.title}</h3>
          <p className="panel-quiet">{role.dates}</p>
          <Duties role={role} />
        </section>
      ))}
    </>
  );
}

export function Experience() {
  return (
    <Run id="experience" name="Experience" rail={<YearStrip />}>
      {DATA.work.map((job, index) => (
        <Row
          key={job.id}
          id={job.id}
          date={job.period}
          title={job.company}
          note={
            job.note ??
            job.roles.map((role) => (
              <span key={role.title} className="row-role">
                {role.title}
              </span>
            ))
          }
          year={job.year}
          lead={index === 0}
          logo={<Logo src={job.logo} />}
        >
          <div className="panel">
            <div className="panel-text">
              <JobDetail job={job} />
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
        logo={<LogoGroup />}
      >
        <div className="panel">
          <ul className="panel-text logo-list">
            {DATA.earlierRoles.map((role) => (
              <li key={role.company}>
                {role.logo && <Logo src={role.logo} />}
                <p>
                  <strong>{role.company}</strong> ({role.period}): {role.title}.{" "}
                  {role.summary}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Row>
    </Run>
  );
}
