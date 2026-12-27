import Image from "next/image";
import { IconLink } from "@/components/icon-link";
import { CURRENT_ROLE, DATA } from "@/data/resume";

/**
 * The opening. The name and photo are the same elements that dock into the
 * header on scroll; the motion is all in site.css.
 */
export function Hero() {
  const { GitHub, LinkedIn, X } = DATA.contact.social;
  return (
    <section aria-labelledby="name" className="hero">
      <div className="hero-name-slot">
        <h1 id="name" className="hero-name" data-dock>
          {DATA.name}
        </h1>
      </div>
      <hr className="hero-rule" />
      <div className="hero-body">
        <div className="hero-photo-slot">
          <div className="hero-photo">
            <Image
              src={DATA.avatarUrl}
              alt={DATA.name}
              width={960}
              height={1280}
              sizes="(max-width: 680px) 100vw, 244px"
              priority
            />
          </div>
        </div>
        <div className="hero-copy">
          <p className="hero-role">
            <span className="role-full">
              {CURRENT_ROLE.title} at {CURRENT_ROLE.company}, {DATA.location}
            </span>
            <span className="role-short">
              {CURRENT_ROLE.short ?? CURRENT_ROLE.title}
            </span>
          </p>
          <p className="hero-statement">{DATA.statement}</p>
          <p className="hero-focus">{DATA.focus}</p>
          <div className="hero-links">
            <a href={`mailto:${DATA.contact.email}`}>{DATA.contact.email}</a>
            <div>
              <a href={DATA.resumeUrl} target="_blank" rel="noopener">
                Résumé
              </a>
              <IconLink icon="GitHub" href={GitHub.url} />
              <IconLink icon="LinkedIn" href={LinkedIn.url} />
              <IconLink icon="X" href={X.url} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
