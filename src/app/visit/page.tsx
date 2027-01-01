import type { Metadata } from "next";
import Link from "next/link";
import Faq from "@/components/Faq";
import FindUs from "@/components/FindUs";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { Porch } from "@/components/art";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Hours, Map & Directions in West End, Roatán",
  description:
    "Find Sandy Buns on the main road in West End, Roatán, near Half Moon Bay. Opening hours, map, parking, payment, phone and WhatsApp.",
  path: "/visit",
});

export default function VisitPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Visit", href: "/visit" }]} />
      <section className="bg-sea pb-24 pt-14 text-white md:pt-20">
        <div className="wrap">
          <div className="mb-12 grid items-end gap-10 md:grid-cols-2 lg:gap-16">
            <div className="md:self-center">
              <h1 className="text-[clamp(3rem,6.6vw,6rem)]">Look for the blue porch</h1>
              <p className="mt-5 max-w-[36ch] text-xl">West End, Roatán. There&apos;s a giant bun on the roof. You&apos;ll manage.</p>
            </div>
            <Porch className="w-full" />
          </div>
          <FindUs />
        </div>
      </section>
      <section className="bg-sun-pale pb-32 pt-20 md:pt-28">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <h2 className="h-big max-w-[10ch]">Before you come</h2>
            <Link href="/menu" className="btn-ink mt-8">Pick your breakfast</Link>
            <p className="mt-6 max-w-[34ch]">
              Coming off a ship? Read our <Link href="/roatan-cruise-day-food" className="link">cruise day guide</Link>.
            </p>
          </div>
          <Faq />
        </div>
      </section>
    </>
  );
}
