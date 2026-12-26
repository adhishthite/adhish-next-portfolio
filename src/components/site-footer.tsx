import { MEDIUM_PROFILE_URL } from "@/data/medium";
import { DATA } from "@/data/resume";

export function SiteFooter() {
  const links: [label: string, href: string][] = [
    ["LinkedIn", DATA.contact.social.LinkedIn],
    ["GitHub", DATA.contact.social.GitHub],
    ["X", DATA.contact.social.X],
    ["Medium", MEDIUM_PROFILE_URL],
    ["R\u00e9sum\u00e9 (PDF)", DATA.resumeUrl],
    ["RSS feed", "/rss.xml"],
  ];
  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <h2 className="display section-title">Contact</h2>
        <a className="email display" href={`mailto:${DATA.contact.email}`}>
          {DATA.contact.email}
        </a>
        <ul className="links">
          {links.map(([label, href]) => (
            <li key={label}>
              <a href={href} rel={href.startsWith("/") ? undefined : "me"}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <p>
          {DATA.name}, {DATA.location}
        </p>
      </div>
    </footer>
  );
}
