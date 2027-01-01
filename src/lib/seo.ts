import type { Metadata } from "next";
import { siteConfig } from "./siteConfig";

const image = {
  url: "/images/og.jpg",
  width: 1200,
  height: 630,
  alt: "Illustrated cinnamon bun in a cowboy hat rising over the sea at Sandy Buns in West End, Roatán",
};

interface PageSeo {
  title: string;
  description: string;
  path: string;
  /** Use the title exactly, without the site name added. */
  absolute?: boolean;
  locale?: string;
  languages?: Record<string, string>;
}

/** One place for titles, canonical and share tags, so no page inherits another page's URL. */
export function pageMetadata({ title, description, path, absolute, locale = "en_US", languages }: PageSeo): Metadata {
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path, languages },
    openGraph: { type: "website", locale, url: path, siteName: siteConfig.name, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

/** The home page exists in two languages. */
export const homeLanguages = { en: "/", es: "/es", "x-default": "/" };
