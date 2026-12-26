import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { DM_Mono, DM_Sans } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { HashLinks } from "@/components/hash-links";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { CURRENT_ROLE, DATA } from "@/data/resume";
import { siteOgImage } from "@/lib/og";
import { personJsonLd } from "@/lib/structured-data";
import { darkToken, lightToken } from "@/lib/tokens";
import { cn } from "@/lib/utils";
import "./globals.css";

const fontSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

/* Code only, so it is fetched when a page uses it */
const fontMono = DM_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-mono",
  preload: false,
});

const siteTitle = `${DATA.name} · ${CURRENT_ROLE.title} at ${CURRENT_ROLE.company}`;

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: siteTitle,
    template: `%s · ${DATA.name}`,
  },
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
    url: DATA.url,
    siteName: DATA.name,
    locale: "en_US",
    type: "website",
    images: [{ url: siteOgImage(), width: 1200, height: 630, alt: DATA.name }],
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

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: lightToken("ground") },
    { media: "(prefers-color-scheme: dark)", color: darkToken("ground") },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(fontSans.variable, fontMono.variable)}
      // Next.js turns smooth scrolling off while it changes pages
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-dvh font-sans">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <SiteHeader />
          <div id="main">{children}</div>
          <SiteFooter />
          <HashLinks />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
