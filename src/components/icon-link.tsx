import {
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
  Rss,
  XLogo,
} from "@phosphor-icons/react/ssr";

const ICONS = {
  Email: EnvelopeSimple,
  GitHub: GithubLogo,
  LinkedIn: LinkedinLogo,
  X: XLogo,
  RSS: Rss,
} as const;

/** A contact link: words on wide screens, an icon on phones. */
export function IconLink({
  icon,
  href,
  label = icon,
}: {
  icon: keyof typeof ICONS;
  href: string;
  label?: string;
}) {
  const Icon = ICONS[icon];
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className="icon-link"
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      <Icon aria-hidden />
      <span className="icon-label">{label}</span>
    </a>
  );
}
