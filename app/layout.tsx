import type { Metadata, Viewport } from "next";
import { Castoro, Public_Sans } from "next/font/google";
import "./globals.css";

const display = Castoro({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });
const body = Public_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://praisedaniel.dev"),
  title: {
    default: "Praise Daniel | Software Engineer",
    template: "%s | Praise Daniel"
  },
  description:
    "Nigerian software engineer building full-stack and backend systems: ordering and payments, streaming, review workflows, admin dashboards, APIs and AI integrations.",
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
    title: "Praise Daniel | Software Engineer",
    description: "Platforms, Not Pages. Custom backend-heavy systems for real organizations."
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  themeColor: "#181818",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
