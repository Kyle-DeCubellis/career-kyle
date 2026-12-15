import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const plexSans = localFont({
  src: "./fonts/plex-sans.woff2",
  weight: "100 700",
  variable: "--font-plex-sans",
  display: "swap",
});

const plexMono = localFont({
  src: [
    { path: "./fonts/plex-mono-400.woff2", weight: "400" },
    { path: "./fonts/plex-mono-500.woff2", weight: "500" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
});

const SITE_URL = "https://kyledecubellis.com";
const TITLE = "Kyle DeCubellis - VP of Product, Consumer Hardware";
const DESCRIPTION =
  "15+ years taking consumer electronics from prototype to mass production at Bose, Hatch and Raycon. Product org builder, patented audio engineer, and an AI-first operator.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  authors: [{ name: "Kyle DeCubellis", url: SITE_URL }],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "Kyle DeCubellis",
    type: "profile",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3efe6" },
    { media: "(prefers-color-scheme: dark)", color: "#12110e" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kyle DeCubellis",
  url: SITE_URL,
  email: "mailto:kyleopsdev@gmail.com",
  jobTitle: "VP of Product Strategy & Operations",
  worksFor: { "@type": "Organization", name: "Raycon Global" },
  alumniOf: [
    { "@type": "Organization", name: "Bose Corporation" },
    { "@type": "Organization", name: "Hatch" },
  ],
  address: { "@type": "PostalAddress", addressRegion: "MA", addressCountry: "US" },
  knowsAbout: [
    "Consumer electronics",
    "Product management",
    "Acoustic engineering",
    "Bluetooth Low Energy",
    "Contract manufacturing",
    "AI automation",
  ],
  sameAs: ["https://www.linkedin.com/in/kyledecubellis", "https://kyledec.com"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plexSans.variable} ${plexMono.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
