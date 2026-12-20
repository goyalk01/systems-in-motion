import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { site } from "@/lib/site";
import { profile } from "@/content/profile";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Header } from "@/components/shell/Header";
import { Footer } from "@/components/shell/Footer";
import { RouteScan } from "@/components/shell/RouteScan";
import { ScrollProgress } from "@/components/shell/ScrollProgress";
import { buildSearchIndex } from "@/lib/search";
import { SkipLink } from "@/components/shell/SkipLink";
import { palette } from "@/lib/palette";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.title,
  authors: [{ name: profile.name, url: profile.links.github }],
  creator: profile.name,
  keywords: [...site.keywords],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: site.title,
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: palette.canvas,
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Computer Science & Engineering undergraduate",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: profile.university,
  },
  url: site.url,
  sameAs: [profile.links.github, profile.links.linkedin, profile.links.leetcode],
  knowsAbout: [
    "Software engineering",
    "Backend systems",
    "Full-stack development",
    "Applied machine learning",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const searchIndex = buildSearchIndex();

  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <SkipLink />
        <div className="atmosphere" aria-hidden="true" />
        <ScrollProgress />
        <RouteScan />
        <MotionProvider>
          <Header entries={searchIndex} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
        <script
          type="application/ld+json"
          // Static, author-controlled JSON; no user input is interpolated.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
