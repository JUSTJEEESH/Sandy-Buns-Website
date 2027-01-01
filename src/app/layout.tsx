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
    default:
      "Sandy Buns Bakery & Cafe: Famous Cinnamon Buns in West End, Roatán",
    template: "%s | Sandy Buns, West End, Roatán",
  },
  description:
    "Famous cinnamon buns and big Texas-style breakfasts in West End, Roatán. Fresh baked every morning. Breakfast served all day. Burgers, brisket, and bakery too.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title:
      "Sandy Buns Bakery & Cafe: Famous Cinnamon Buns in West End, Roatán",
    description:
      "Famous cinnamon buns and big Texas-style breakfasts in West End, Roatán. Fresh baked every morning. Breakfast served all day.",
    images: [
      {
        url: "/images/og.jpg",
        width: 1200,
        height: 630,
        alt: "Sandy Buns Bakery & Cafe, best Breakfast in West End, Roatán, Honduras",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Sandy Buns Bakery & Cafe: Famous Cinnamon Buns in West End, Roatán",
    description:
      "Famous cinnamon buns and big Texas-style breakfasts. Fresh baked every morning in West End, Roatán.",
    images: ["/images/og.jpg"],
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
