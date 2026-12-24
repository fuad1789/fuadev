import type { Metadata } from "next";
import { Encode_Sans, Encode_Sans_Condensed } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { BRAND, SITE_URL } from "@/lib/site";
import "./globals.css";

/* Both cover Azerbaijani in full (ə, Ə, ₼). Check that before swapping either. */
const sans = Encode_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const display = Encode_Sans_Condensed({
  subsets: ["latin", "latin-ext"],
  weight: ["600"],
  variable: "--font-display",
  display: "swap",
});

/* Shared with the /manat zone so one GA4 property counts the whole site. */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const TITLE = "Fuad Bağıyev — Full-stack developer";
const DESCRIPTION =
  "Full-stack developer. Azeri Edu (LMS), Payla.az marketplace və SDU-nun rəsmi portalları daxil olmaqla production mühitində işləyən məhsullar qururam.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s — Fuad Bağıyev",
  },
  description: DESCRIPTION,
  applicationName: BRAND,
  authors: [{ name: "Fuad Bağıyev", url: SITE_URL }],
  creator: "Fuad Bağıyev",
  keywords: [
    "full-stack developer",
    "Next.js developer",
    "Azərbaycan developer",
    "web development Baku",
    "Fuad Bağıyev",
  ],
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Fuad Bağıyev",
    title: TITLE,
    description: DESCRIPTION,
    locale: "az_AZ",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: "@fuad1789",
  },
  robots: { index: true, follow: true },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Fuad Bağıyev",
  alternateName: "Fuad Bagiyev",
  url: SITE_URL,
  jobTitle: "Full-stack developer",
  email: "mailto:fuadbagiyev@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sumqayıt",
    addressCountry: "AZ",
  },
  sameAs: [
    "https://github.com/fuad1789",
    "https://www.linkedin.com/in/fuad-bağıyev-b70069238/",
  ],
  knowsAbout: ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "MongoDB"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="az" className={`${sans.variable} ${display.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
      {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
    </html>
  );
}
