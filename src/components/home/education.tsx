import { Logo } from "@/components/logo";
import { DATA } from "@/data/resume";

const issued = (date: string) =>
  Date.parse(date.replace("Issued ", "1 ").concat(" UTC"));

export function Education() {
  const certificates = [...DATA.certificates].sort(
    (a, b) => issued(b.date) - issued(a.date),
  );
  return (
    <section className="education wrap" aria-labelledby="education-title">
      <h2 id="education-title" className="display section-title">
        Education
      </h2>
      <div>
        <ul className="schools">
          {DATA.education.map((entry) => (
            <li key={entry.school}>
              <Logo src={entry.logoUrl} name={entry.school} />
              <div>
                <h3 className="display">{entry.degree}</h3>
                <p>
                  <a href={entry.href}>{entry.school}</a>
                </p>
                <p className="years">
                  {entry.start} to {entry.end}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <details>
          <summary>
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m7.5 4.5 5.5 5.5-5.5 5.5"
              />
            </svg>
            {certificates.length} certificates
          </summary>
          <ul className="certificates">
            {certificates.map(({ name, issuer, date, url }) => (
              <li key={name}>
                {url ? <a href={url}>{name}</a> : name}
                <span>
                  {issuer}, {date.replace("Issued ", "")}
                </span>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
