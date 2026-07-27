import type { Metadata } from "next";

import { brand } from "@/lib/data";

import "./globals.css";

const siteUrl = `https://${brand.site}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${brand.name} — ${brand.title}`,
    template: `%s — ${brand.name}`,
  },
  description: brand.tagline,
  keywords: [
    "Senior Full-Stack Engineer",
    "Technical Architect",
    "Next.js Developer",
    "NestJS",
    "Golang Engineer",
    "Cloud Solutions Engineer",
    brand.name,
  ],
  authors: [{ name: brand.name, url: siteUrl }],
  creator: brand.name,
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${brand.name} — ${brand.title}`,
    description: brand.tagline,
    siteName: brand.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${brand.name} — ${brand.title}`,
    description: brand.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-white font-sans text-ink-800 antialiased">
        {children}
      </body>
    </html>
  );
}
