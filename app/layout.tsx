import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://praisedaniel.dev"),
  title: {
    default: "Praise Daniel | Full-Stack Platform Engineer",
    template: "%s | Praise Daniel"
  },
  description:
    "Full-Stack Platform Engineer building PHP/MySQL platforms, admin systems, streaming workflows, AI integrations, and production recovery for serious organizations.",
  keywords: [
    "Praise Daniel",
    "Full-Stack Platform Engineer",
    "PHP developer Nigeria",
    "MySQL platform engineer",
    "admin dashboard developer",
    "streaming platform developer",
    "AI integration developer"
  ],
  authors: [{ name: "Praise Daniel" }],
  creator: "Praise Daniel",
  openGraph: {
    title: "Praise Daniel | Platforms, Not Pages",
    description:
      "Custom web platforms, backend systems, media workflows, admin dashboards, and AI integrations for organizations that need real software.",
    url: "https://praisedaniel.dev",
    siteName: "Praise Daniel Portfolio",
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Praise Daniel | Full-Stack Platform Engineer",
    description: "Platforms, Not Pages. Custom backend-heavy systems for real organizations."
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  themeColor: "#07090f",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <div className="noise" aria-hidden="true" />
      </body>
    </html>
  );
}
