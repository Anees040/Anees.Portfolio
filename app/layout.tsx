import type { Metadata, Viewport } from "next";
import { DM_Sans, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";
import { MotionProvider } from "@/components/portfolio/motion";
import { AskAnees } from "@/components/portfolio/ask-anees";
import "./globals.css";

const display = Instrument_Serif({ variable: "--font-instrument-serif", weight: "400", style: ["normal", "italic"], subsets: ["latin"], display: "swap" });
const sans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], display: "swap" });
const mono = IBM_Plex_Mono({ variable: "--font-ibm-plex-mono", weight: "400", subsets: ["latin"], display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
const socialImage = siteUrl
  ? { url: `${siteUrl}/brand/og-card.png`, width: 1200, height: 630, alt: "Muhammad Anees — Software Developer. Flutter, backend engineering and software quality." }
  : undefined;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } } : {}),
  title: "Muhammad Anees — Software Developer",
  description: "Muhammad Anees is a Software Engineering student building thoughtful mobile applications and practical digital products. Explore SportLynk, FitPilot, Sukoon, and EduVerse.",
  applicationName: "Muhammad Anees — Personal Portfolio",
  authors: [{ name: "Muhammad Anees", url: "https://github.com/Anees040" }],
  icons: { icon: "/brand/monogram.svg" },
  openGraph: {
    title: "Muhammad Anees — Software Developer",
    description: "Flutter applications, backend systems and software quality. Selected work: SportLynk, FitPilot, Sukoon and EduVerse.",
    type: "website",
    siteName: "Muhammad Anees",
    locale: "en_US",
    ...(siteUrl && socialImage ? { url: `${siteUrl}/`, images: [socialImage] } : {}),
  },
  twitter: {
    card: socialImage ? "summary_large_image" : "summary",
    title: "Muhammad Anees — Software Developer",
    description: "Flutter applications, backend systems and software quality.",
    ...(socialImage ? { images: [socialImage.url] } : {}),
  },
};

export const viewport: Viewport = { themeColor: "#F4F0E8", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body><MotionProvider>{children}<AskAnees /></MotionProvider></body>
    </html>
  );
}
