import { DATA } from "@/data/resume";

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
            <a href={`mailto:${DATA.contact.email}`}>{DATA.contact.email}</a>
          </li>
          <li>
            <a href={DATA.resumeUrl} target="_blank" rel="noopener">
              Résumé
            </a>
          </li>
          {[GitHub, LinkedIn, X].map((link) => (
            <li key={link.name}>
              <a href={link.url} target="_blank" rel="noopener noreferrer">
                {link.name}
              </a>
            </li>
          ))}
          <li>
            <a href="/rss.xml">RSS</a>
          </li>
        </ul>
      </footer>
    </div>
  );
}
