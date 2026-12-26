import { EnvelopeSimple } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import { CURRENT_ROLE, DATA } from "@/data/resume";
import { HeroSystem } from "./hero-system";
import "./hero.css";

export function Hero() {
  const logo = CURRENT_ROLE.logoUrl;
  return (
    <section id="profile" aria-labelledby="name" className="hero">
      <div className="wrap hero-layout">
        <div className="hero-intro">
          <Image
            src={DATA.avatarUrl}
            alt={`Portrait of ${DATA.name}`}
            width={122}
            height={122}
            sizes="122px"
            loading="eager"
            className="hero-portrait"
          />
          <h1 id="name" className="hero-name">
            {DATA.name}
          </h1>
          <p className="hero-role">
            {CURRENT_ROLE.title} at{" "}
            <span className="hero-employer">
              {logo && <Image src={logo} alt="" width={20} height={20} />}
              {CURRENT_ROLE.company}
            </span>
          </p>
          <p className="hero-sentence">{DATA.intro}</p>
          <p className="hero-background">{DATA.background}</p>
          <div className="hero-actions">
            <a
              href={`mailto:${DATA.contact.email}`}
              className="control button-primary"
            >
              <EnvelopeSimple aria-hidden className="size-4.5" />
              Email me
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener"
              className="control font-[610]"
            >
              Résumé (PDF)
            </a>
          </div>
        </div>
        <HeroSystem areas={DATA.areas.map((area) => area.label)} />
      </div>
    </section>
  );
}
