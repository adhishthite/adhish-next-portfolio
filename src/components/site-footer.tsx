import { DATA } from "@/data/resume";
import { IconLink } from "./icon-link";

const { GitHub, LinkedIn, X } = DATA.contact.social;

export function SiteFooter() {
  return (
    <div className="shell">
      <footer id="contact" className="site-footer">
        <p>
          {DATA.name}, {DATA.location}
        </p>
        <ul>
          <li>
            <IconLink
              icon="Email"
              href={`mailto:${DATA.contact.email}`}
              label={DATA.contact.email}
            />
          </li>
          <li className="footer-resume">
            <a href={DATA.resumeUrl} target="_blank" rel="noopener">
              Résumé
            </a>
          </li>
          <li>
            <IconLink icon="GitHub" href={GitHub.url} />
          </li>
          <li>
            <IconLink icon="LinkedIn" href={LinkedIn.url} />
          </li>
          <li>
            <IconLink icon="X" href={X.url} />
          </li>
          <li>
            <IconLink icon="RSS" href="/rss.xml" />
          </li>
        </ul>
      </footer>
    </div>
  );
}
