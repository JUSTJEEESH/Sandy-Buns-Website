import type { Metadata, Viewport } from "next";
import { Caprasimo, Figtree } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { RestaurantJsonLd, WebSiteJsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/lib/siteConfig";

const display = Caprasimo({ weight: "400", subsets: ["latin", "latin-ext"], variable: "--font-display" });
const body = Figtree({ subsets: ["latin", "latin-ext"], variable: "--font-body" });

export const viewport: Viewport = { themeColor: "#FFC93C" };

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: "%s | Sandy Buns",
  },
  description: siteConfig.description,
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  verification: {
    google: siteConfig.verification.google || undefined,
    other: siteConfig.verification.bing ? { "msvalidate.01": siteConfig.verification.bing } : undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <RestaurantJsonLd />
        <WebSiteJsonLd />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
