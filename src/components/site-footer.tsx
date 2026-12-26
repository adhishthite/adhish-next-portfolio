import { CURRENT_ROLE, DATA } from "@/data/resume";

const links = [
  { label: "Email me", href: `mailto:${DATA.contact.email}` },
  { label: "GitHub", href: DATA.contact.social.GitHub.url },
  { label: "LinkedIn", href: DATA.contact.social.LinkedIn.url },
  { label: "X", href: DATA.contact.social.X.url },
];

export function SiteFooter() {
  return (
    <footer id="contact">
      <div className="wrap site-footer-row">
        <p>
          <strong>{DATA.name}</strong>
          {CURRENT_ROLE.title} at {CURRENT_ROLE.company}
        </p>
        <ul>
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="control"
                {...(link.href.startsWith("http") && {
                  target: "_blank",
                  rel: "noopener",
                })}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
