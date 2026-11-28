import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import React from "react";
import { AmbientBackdrop } from "@/components/layout/AmbientBackdrop";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { WorkspaceUIProvider } from "@/components/layout/WorkspaceUIProvider";
import { MobileBackButton } from "@/components/navigation/MobileBackButton";
import { NavigationBar } from "@/components/navigation/NavigationBar";
import { ServiceWorkerRegister } from "@/components/pwa/ServiceWorkerRegister";
import { RecruiterQuickView } from "@/components/sections/RecruiterQuickView";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { PROFILE } from "@/config/portfolio";
import { THEME_STORAGE_KEY } from "@/config/theme";
import { getSiteUrl } from "@/lib/utils/cn";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Dhanush Kumar B | Software Engineer Portfolio",
    template: "%s | Dhanush Kumar B",
  },
  description:
    "Explore the portfolio of Dhanush Kumar B, a Computer Science and Engineering student specializing in Java, Data Structures and Algorithms, full-stack development, and AI-powered applications.",
  alternates: {
    canonical: "/",
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "DK Portfolio",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Dhanush Kumar B — Portfolio 2.0",
    title: "Dhanush Kumar B | Software Engineer Portfolio",
    description:
      "Crimson Noir Portfolio 2.0 — Computer Science & Engineering student building full-stack and AI-powered software.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dhanush Kumar B | Software Engineer Portfolio",
    description:
      "Computer Science & Engineering student specializing in Java, DSA, full-stack development, and applied AI.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#1B1717" },
    { media: "(prefers-color-scheme: light)", color: "#EEEBDD" },
  ],
};

const THEME_INIT_SCRIPT = `(function(){try{var k='${THEME_STORAGE_KEY}';var p=localStorage.getItem(k);var r=(p==='light'||p==='dark')?p:'dark';var d=document.documentElement;d.setAttribute('data-theme',r);d.classList.remove('light','dark');d.classList.add(r);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.fullName,
    url: siteUrl,
    email: PROFILE.emailHref,
    telephone: PROFILE.phone,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: PROFILE.institution,
    },
    sameAs: [
      "https://www.linkedin.com/in/dhanush-kumar-b-3058962bb/",
      "https://github.com/Dhanush-hub-alt",
      "https://leetcode.com/u/DHANUSH-KUMAR_B/",
      PROFILE.previousPortfolioUrl,
    ],
    knowsAbout: [
      "Java",
      "Data Structures and Algorithms",
      "Full-Stack Web Development",
      "Artificial Intelligence",
      "React.js",
      "Node.js",
      "FastAPI",
      "Python",
      "SQL",
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Dhanush Kumar B — Portfolio 2.0",
    url: siteUrl,
    description: PROFILE.heroSubheadline,
  };

  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${spaceGrotesk.variable} ${geist.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="theme-color" content="#1B1717" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <WorkspaceUIProvider>
            <a href="#main-content" className="skip-link">
              Skip to main content
            </a>
            <ScrollProgress />
            <AmbientBackdrop />
            <NavigationBar />
            <main id="main-content" tabIndex={-1} className="min-h-[calc(100vh-14rem)]">
              <MobileBackButton />
              {children}
            </main>
            <Footer />
            <RecruiterQuickView />
            <ServiceWorkerRegister />
          </WorkspaceUIProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
