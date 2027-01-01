import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import MenuBrowser from "@/components/MenuBrowser";
import { CinnamonBun } from "@/components/art";

export const metadata: Metadata = {
  title: "Menu: Breakfast, Burgers & Bakery",
  description:
    "Full menu and prices for Sandy Buns Bakery & Cafe in West End, Roatán. Famous cinnamon buns, Texas Benedict, smoked brisket, handmade burgers and more. Breakfast served all day.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Menu", href: "/menu" }]} />
      <section className="relative isolate overflow-hidden bg-sun pb-12 pt-12 md:pb-16 md:pt-16">
        <CinnamonBun id="menu" className="absolute -bottom-40 -right-24 -z-10 w-64 md:-bottom-64 md:right-[4%] md:w-[30rem]" />
        <div className="wrap">
          <h1 className="text-[clamp(3rem,7.4vw,6.5rem)]">The menu</h1>
          <p className="mt-4 max-w-[30ch] text-xl font-medium">
            Breakfast all day. Everything made fresh. Portions are generous, you&apos;ve been warned.
          </p>
        </div>
      </section>
      <MenuBrowser />
    </>
  );
}
