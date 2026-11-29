import type { Metadata } from "next";
import { Limelight, Josefin_Sans } from "next/font/google";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";
import CookieBanner from "@/components/layout/CookieBanner";
import CharityDriveBar from "@/components/sections/CharityDriveBar";
import { isCharityDriveLive } from "@/lib/charityDrive";
import "./globals.css";

const limelight = Limelight({
  weight: "400",
  variable: "--font-limelight",
  subsets: ["latin"],
});

const josefinSans = Josefin_Sans({
  weight: ["400", "600", "700"],
  variable: "--font-josefin",
  subsets: ["latin"],
});

const shareImage = {
  url: "/images/cheering-supporter.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Arizona Spurs, Phoenix, Arizona, beside an illustration of a cheering supporter raising a fist.",
};

export const metadata: Metadata = {
  title: "Arizona Spurs | Tottenham Hotspur Supporters Club — Phoenix",
  description:
    "Phoenix's officially recognized Tottenham Hotspur supporters club. Watch parties at Fibbers in Chandler. Est. 2014.",
  metadataBase: new URL("https://www.arizonaspurs.com"),
  openGraph: {
    siteName: "Arizona Spurs",
    locale: "en_US",
    type: "website",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImage],
  },
  icons: {
    icon: [
      { url: "/mark-navy.svg", type: "image/svg+xml", media: "(prefers-color-scheme: light)" },
      { url: "/mark-white.svg", type: "image/svg+xml", media: "(prefers-color-scheme: dark)" },
      // Google Search needs a square icon at a multiple of 48px; the mark SVGs aren't square.
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/icon-192.png",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "SportsOrganization",
  name: "Arizona Spurs",
  alternateName: "Arizona Spurs Supporters Club",
  description:
    "Phoenix's officially recognized Tottenham Hotspur supporters club. Watch parties at Fibber Magee's Pub in Chandler since 2014.",
  url: "https://www.arizonaspurs.com",
  foundingDate: "2014",
  email: "board@arizonaspurs.com",
  sameAs: [
    "https://www.facebook.com/ArizonaSpurs",
    "https://www.instagram.com/officialarizonaspurs/",
    "https://x.com/ArizonaSpurs",
  ],
  location: {
    "@type": "Place",
    name: "Fibber Magee's Pub",
    address: {
      "@type": "PostalAddress",
      streetAddress: "1989 W Elliot Rd",
      addressLocality: "Chandler",
      addressRegion: "AZ",
      postalCode: "85224",
      addressCountry: "US",
    },
  },
  memberOf: {
    "@type": "SportsOrganization",
    name: "Tottenham Hotspur FC",
    url: "https://www.tottenhamhotspur.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${limelight.variable} ${josefinSans.variable} h-full`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-near-black antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-spurs-navy focus:text-white focus:font-josefin"
        >
          Skip to main content
        </a>
        <NavBar />
        {isCharityDriveLive() && <CharityDriveBar />}
        {children}
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
