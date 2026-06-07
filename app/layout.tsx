import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://antonhansson.se"),
  title: "Anton Hansson - Digital Experience Manager",
  description:
    "Digital experience designer building football storefronts at Unisport - and other things on the side.",
  keywords: [
    "Anton Hansson",
    "UX designer",
    "product design",
    "digital experience",
    "ecommerce",
    "Unisport",
    "Stockholm",
  ],
  authors: [{ name: "Anton Hansson" }],
  creator: "Anton Hansson",
  openGraph: {
    type: "website",
    locale: "en_SE",
    url: "https://antonhansson.se",
    title: "Anton Hansson - Digital Experience Manager",
    description:
      "Digital experience designer building football storefronts at Unisport - and other things on the side.",
    siteName: "Anton Hansson",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Anton Hansson - Digital Experience Manager",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anton Hansson - Digital Experience Manager",
    description:
      "Digital experience designer building football storefronts at Unisport - and other things on the side.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Anton Hansson",
  jobTitle: "Digital Experience Manager",
  description:
    "Digital experience designer building football storefronts at Unisport - and other things on the side.",
  url: "https://antonhansson.se",
  email: "karl.anton.hansson@hotmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Stockholm",
    addressCountry: "SE",
  },
  sameAs: [],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
