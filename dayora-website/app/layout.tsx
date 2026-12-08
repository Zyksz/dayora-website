import type { Metadata, Viewport } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import "./sections.css";

const sans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-dm-sans", display: "swap" });
const serif = Playfair_Display({ subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"], variable: "--font-playfair", display: "swap" });

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

const description =
  "Your special days, relationships, memories and adventures — all in one beautifully customizable space.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Dayora — Every moment deserves to be remembered",
    template: "%s · Dayora"
  },
  description,
  applicationName: "Dayora",
  openGraph: {
    type: "website",
    siteName: "Dayora",
    title: "Dayora — Every moment deserves to be remembered",
    description
  },
  twitter: {
    card: "summary_large_image",
    title: "Dayora — Every moment deserves to be remembered",
    description
  }
};

export const viewport: Viewport = {
  themeColor: "#fffdfb"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
