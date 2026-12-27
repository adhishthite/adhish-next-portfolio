import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import {
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  Schibsted_Grotesk,
} from "next/font/google";
import { CursorHalo } from "@/components/cursor-halo";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { MEDIUM_PROFILE_URL } from "@/data/medium";
import { CURRENT_ROLE, DATA, MAIN_OPENING } from "@/data/resume";
import { siteOgImage } from "@/lib/og";
import { cn } from "@/lib/utils";
import "./globals.css";
import "./site.css";

const display = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
});

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-plex-sans",
});

/* Only posts use these two, so they load on demand */
const sansItalic = IBM_Plex_Sans({
  subsets: ["latin"],
  style: "italic",
  variable: "--font-plex-italic",
  preload: false,
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  preload: false,
});

const description = `${CURRENT_ROLE.title} at ${CURRENT_ROLE.company}. ${MAIN_OPENING.statement} ${MAIN_OPENING.focus}`;

/**
 * Runs before first paint: marks that JavaScript is on, picks this load's
 * opening line (never the one shown last time), and plays the short opening
 * animation once per visit when the visit starts on the homepage.
 */
const bootScript = `(function(d){d.classList.add("js");var n=${DATA.openings.length},k="opening",l=-1;try{l=parseInt(localStorage.getItem(k)||"-1",10)}catch(e){}var i=l>=0&&l<n?(l+1+Math.floor(Math.random()*(n-1)))%n:Math.floor(Math.random()*n);d.dataset.opening=i;try{localStorage.setItem(k,i)}catch(e){}if(location.pathname==="/"&&!location.hash){d.classList.add("intro");setTimeout(function(){d.classList.remove("intro")},1000)}})(document.documentElement)`;

const siteTitle = `${DATA.name} | ${CURRENT_ROLE.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: siteTitle,
    template: `%s | ${DATA.name}`,
  },
  description,
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": [{ url: "/rss.xml", title: `${DATA.name}` }],
    },
  },
  openGraph: {
    title: siteTitle,
    description,
    url: DATA.url,
    siteName: DATA.name,
    locale: "en_US",
    type: "website",
    images: [{ url: siteOgImage(), width: 1200, height: 630, alt: DATA.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description,
    creator: "@xadhish",
    images: [siteOgImage()],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    {
      media: "(prefers-color-scheme: light)",
      color: "oklch(0.906 0.015 74)",
    },
    { media: "(prefers-color-scheme: dark)", color: "oklch(0.214 0.01 60)" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: DATA.name,
  url: DATA.url,
  image: `${DATA.url}${DATA.avatarUrl}`,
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
    name: school.fullName,
  })),
  knowsAbout: DATA.areas,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={cn(
        display.variable,
        sans.variable,
        sansItalic.variable,
        mono.variable,
      )}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <CursorHalo />
          <div aria-hidden className="grain" />
          <SiteHeader />
          {children}
          <SiteFooter />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
