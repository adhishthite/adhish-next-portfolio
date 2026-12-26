import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ScrollMemory } from "@/components/scroll-memory";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SmoothScroll } from "@/components/smooth-scroll";
import { CURRENT_ROLE, DATA } from "@/data/resume";
import { siteOgImage } from "@/lib/og";
import { jsonLd, personNode, websiteNode } from "@/lib/structured-data";
import { HEAD_SCRIPT } from "@/lib/theme";
import { token } from "@/lib/tokens";
import "./globals.css";

/** Anek Latin by Ek Type, cut down to the widths and weights used here. */
const anek = localFont({
  src: "../assets/fonts/AnekLatin-Variable.woff2",
  variable: "--font-anek",
  weight: "400 700",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
  display: "swap",
});

const siteTitle = `${DATA.name}, ${CURRENT_ROLE.title} at ${CURRENT_ROLE.company}`;

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: { default: siteTitle, template: `%s | ${DATA.name}` },
  description: DATA.description,
  authors: [{ name: DATA.name, url: DATA.url }],
  alternates: {
    types: {
      "application/rss+xml": [{ url: "/rss.xml", title: DATA.name }],
    },
  },
  openGraph: {
    title: siteTitle,
    description: DATA.description,
    url: "/",
    siteName: DATA.name,
    locale: "en_US",
    type: "website",
    images: [{ url: siteOgImage(), width: 1200, height: 630, alt: siteTitle }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: DATA.description,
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

const ground = token("ground");

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: ground.light },
    { media: "(prefers-color-scheme: dark)", color: ground.dark },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={anek.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd(personNode(), websiteNode()),
          }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader name={DATA.name} items={DATA.navbar} />
        {children}
        <SiteFooter />
        <ScrollMemory />
        <SmoothScroll />
        <Analytics />
      </body>
    </html>
  );
}
