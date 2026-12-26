import { MEDIUM_PROFILE_URL } from "@/data/medium";
import { CURRENT_ROLE, DATA } from "@/data/resume";

export function SiteFooter() {
  const links = [
    ...Object.entries(DATA.contact.social),
    ["Medium", MEDIUM_PROFILE_URL],
    ["RSS", "/rss.xml"],
  ];
  return (
    <footer className="site-footer">
      <p>
        {DATA.name}, {CURRENT_ROLE.title} at {CURRENT_ROLE.company}
      </p>
      <ul>
        {links.map(([label, href]) => (
          <li key={label}>
            <a href={href} rel={label === "RSS" ? undefined : "me"}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
