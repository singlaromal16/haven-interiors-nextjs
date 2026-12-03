import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Haven Interiors | Thoughtful Interior Design",
  description:
    "Discover timeless interior design, beautiful residential spaces and personalized design services at Haven Interiors.",
  keywords: [
    "interior design",
    "residential interior design",
    "modern home interiors",
    "interior design studio",
  ],
  openGraph: {
    title: "Haven Interiors | Spaces That Feel Like Home",
    description:
      "Creating thoughtful and timeless interior spaces.",
    type: "website",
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