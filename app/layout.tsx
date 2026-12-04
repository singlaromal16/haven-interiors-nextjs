import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://haveninteriors.vercel.app"),
  title: "Haven Interiors | Thoughtful Interior Design",
  description:
    "Discover timeless interior design, beautiful residential spaces and personalized design services at Haven Interiors.",
  keywords: [
    "interior design",
    "residential interior design",
    "modern home interiors",
    "interior design studio",
  ],
  // Google Search Console verification
  verification: {
    google: "_bFlY5YMlO5-TDDOL2Czpa-dmXH2d6l4gLEAwWjinT8",
  },
  // Canonical URL
  alternates: {
    canonical: "/",
  },
  // Search engine indexing
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Haven Interiors | Spaces That Feel Like Home",
    description:
      "Creating thoughtful and timeless interior spaces.",
    type: "website",
    url: "https://haveninteriors.vercel.app/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}