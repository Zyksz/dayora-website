import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dayora — Every moment deserves to be remembered",
  description:
    "Your special days, relationships, memories and adventures — all in one beautifully customizable space.",
  applicationName: "Dayora"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
