import { GithubLogo, LinkedinLogo } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { HomeLink } from "@/components/home-link";
import { ModeToggle } from "@/components/mode-toggle";
import { DATA } from "@/data/resume";
import { darkToken, lightToken } from "@/lib/tokens";

const social = [
  { ...DATA.contact.social.GitHub, Icon: GithubLogo },
  { ...DATA.contact.social.LinkedIn, Icon: LinkedinLogo },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap site-header-row">
        <nav aria-label="Main" className="site-nav">
          <HomeLink name={DATA.name} avatar={DATA.avatarUrl} />
          {DATA.navbar.map((item) => (
            <Link key={item.href} href={item.href} className="control">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="site-tools">
          {social.map(({ name, url, Icon }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener"
              aria-label={name}
              className="control site-social rounded-full"
            >
              <Icon aria-hidden className="size-5.25" />
            </a>
          ))}
          <ModeToggle
            grounds={{ light: lightToken("ground"), dark: darkToken("ground") }}
          />
        </div>
      </div>
    </header>
  );
}
