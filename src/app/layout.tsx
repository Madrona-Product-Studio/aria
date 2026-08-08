import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ProtoBanner } from "@/components/proto-banner";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const description =
  "Aria is an AI companion prototype for navigating menopause: understand what's happening, learn what to expect, and prepare for conversations with your doctor. Educational support, not medical advice.";

export const metadata: Metadata = {
  metadataBase: new URL("https://aria-health-mp.vercel.app"),
  title: "Aria Health · Your guide through menopause",
  description,
  icons: {
    icon: [
      { url: "/icons/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/icons/icon-180.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Aria Health · Your AI guide through menopause",
    description,
    url: "https://aria-health-mp.vercel.app",
    type: "website",
    siteName: "Aria Health",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aria Health · Your AI guide through menopause",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-geist)]">
        <ProtoBanner />
        <Nav />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
