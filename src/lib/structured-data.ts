import { MEDIUM_PROFILE_URL } from "@/data/medium";
import { CURRENT_ROLE, DATA } from "@/data/resume";

export const PERSON_ID = `${DATA.url}/#person`;

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: DATA.name,
  url: DATA.url,
  image: `${DATA.url}${DATA.avatarUrl}`,
  description: DATA.description,
  sameAs: [
    DATA.contact.social.GitHub.url,
    DATA.contact.social.LinkedIn.url,
    DATA.contact.social.X.url,
    MEDIUM_PROFILE_URL,
  ],
  jobTitle: CURRENT_ROLE.title,
  worksFor: { "@type": "Organization", name: CURRENT_ROLE.company },
  alumniOf: DATA.education.map((school) => ({
    "@type": "EducationalOrganization",
    name: school.school,
  })),
  knowsAbout: [
    ...DATA.expertise.map((area) => area.title),
    ...DATA.areas.map((area) => area.label),
  ],
};

export const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${DATA.url}/`,
  name: `${DATA.name} · ${CURRENT_ROLE.title}`,
  mainEntity: { "@id": PERSON_ID },
};
