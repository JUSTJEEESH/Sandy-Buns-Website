"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/siteConfig";
import { LogoMark, Wordmark } from "./Logo";
import { PinIcon, WhatsAppIcon } from "./icons";
import OpenStatus from "./OpenStatus";

const links = [
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Story" },
  { href: "/visit", label: "Visit" },
];

export default function Navbar() {
  const path = usePathname();

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-3 focus:text-white">
        Skip to content
      </a>
      <header className="sticky top-0 z-50 bg-sun">
        <div className="wrap flex h-[72px] items-center gap-4">
          <Link href="/" className="mr-auto flex items-center gap-2.5" aria-label="Sandy Buns, home">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-foam">
              <LogoMark className="w-11" />
            </span>
            <Wordmark className="hidden h-7 w-auto min-[460px]:block md:h-8" />
          </Link>
          <OpenStatus className="hidden text-[15px] lg:inline-flex" />
          <nav aria-label="Main" className="flex lg:ml-4">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={path === href ? "page" : undefined}
                className="flex h-11 items-center rounded-full px-3.5 font-bold transition-colors hover:bg-sun-light aria-[current=page]:bg-ink aria-[current=page]:text-white sm:px-4"
              >
                {label}
              </Link>
            ))}
          </nav>
          <a href={siteConfig.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-ink hidden !min-h-[46px] !px-5 !text-base md:inline-flex">
            <PinIcon /> Directions
          </a>
        </div>
      </header>

      {/* Phone action bar: the two things a hungry tourist needs, always in reach. */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2.5 bg-sun px-4 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 md:hidden">
        <a href={siteConfig.whatsappOrderUrl} target="_blank" rel="noopener noreferrer" className="btn-line !min-h-[48px] !px-3 !text-base">
          <WhatsAppIcon /> Order takeout
        </a>
        <a href={siteConfig.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-ink !min-h-[48px] !px-3 !text-base">
          <PinIcon /> Directions
        </a>
      </div>
    </>
  );
}
