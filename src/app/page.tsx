import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Billboards from "@/components/Billboards";
import HeroBun from "@/components/HeroBun";
import Anatomy from "@/components/Anatomy";
import Faq from "@/components/Faq";
import FindUs from "@/components/FindUs";
import OpenStatus from "@/components/OpenStatus";
import { PinIcon } from "@/components/icons";
import { Boat, Cloud, Dish, Palm, Porch, Porthole, Rays, Star, Waves } from "@/components/art";
import { popularPicks } from "@/lib/menuData";
import { headline, reviews, scores } from "@/lib/reviews";
import { siteConfig } from "@/lib/siteConfig";
import { homeLanguages, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Sandy Buns: Breakfast, Bakery & Burgers in West End, Roatán",
  description:
    "Famous cinnamon buns, big Texas-style breakfasts served all day, burgers and smoked brisket in West End, Roatán. Rated 4.9 on Google. Open 8am to 3pm.",
  path: "/",
  absolute: true,
  languages: homeLanguages,
});

const [hero, ...favorites] = popularPicks;

// Five tiles on a six-column grid: two wide, then three.
const tiles = [
  "bg-sea text-white lg:col-span-3",
  "bg-coral lg:col-span-3",
  "bg-sea-bright lg:col-span-2",
  "bg-sun lg:col-span-2",
  "bg-sun-light lg:col-span-2",
];

export default function Home() {
  return (
    <>
      <section className="relative isolate h-[calc(100svh-72px)] max-h-[900px] min-h-[700px] overflow-hidden bg-sun md:min-h-[600px]">
        {/* The sunrise: bun, rays, sea */}
        <div className="absolute bottom-[17%] left-1/2 aspect-square w-[min(86vw,35svh)] -translate-x-1/2 translate-y-[44%] md:bottom-[20%] md:left-auto md:right-[4%] md:w-[min(46vw,66svh,620px)] md:translate-x-0 md:translate-y-[24%]">
          <Rays className="turn pointer-events-none absolute left-1/2 top-1/2 -ml-[1700px] -mt-[1700px] h-[3400px] w-[3400px] max-w-none" />
          <HeroBun />
        </div>
        <Cloud className="absolute right-[44%] top-[7%] hidden w-40 lg:block" />
        <Cloud className="absolute -right-10 top-[16%] hidden w-52 md:block" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[20%] md:h-[23%]">
          <Boat className="bob absolute -top-9 left-[7%] w-24 md:-top-14 md:left-[38%] md:w-36" />
          <Waves color="#22B3BD" className="drift-slow absolute top-0 h-full w-[200%] max-w-none" />
          <Waves color="#1399A5" count={16} className="drift absolute top-[28%] h-full w-[200%] max-w-none" />
          <Waves color="#0B7A86" count={10} className="drift-slow absolute top-[58%] h-full w-[200%] max-w-none" />
        </div>
        <Palm className="pointer-events-none absolute -bottom-6 -right-28 hidden h-[78%] xl:block" />

        <div className="wrap pointer-events-none relative flex h-full flex-col [&_a]:pointer-events-auto pt-8 max-md:items-center max-md:text-center md:justify-center md:pb-[14%] md:pt-0">
          <OpenStatus className="mb-4 lg:hidden" />
          <h1 className="max-w-[11ch] text-[clamp(2.5rem,6.3vw,5.75rem)] max-md:max-w-none">
            Famous cinnamon buns &amp; big breakfasts
          </h1>
          <p className="mt-4 max-w-[34ch] text-lg font-medium leading-snug md:mt-6 md:text-xl">
            Baked fresh every morning, steps from the beach in West End, Roatán.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 md:mt-8">
            <Link href="/menu" className="btn-ink">See the menu</Link>
            <a href={siteConfig.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-line max-md:hidden">
              <PinIcon /> Get directions
            </a>
          </div>
        </div>
      </section>

      <section className="band overflow-hidden bg-sea text-white">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <h2 className="text-[clamp(3rem,7vw,6rem)]">The Mother Clucker</h2>
            <p className="mt-6 max-w-[44ch] text-lg text-white/95">
              Our number one seller, and yes, it&apos;s breakfast. Six layers of Texas on an open-faced biscuit, served all day.
            </p>
            <p className="mt-6 font-display text-5xl text-sun">{hero.price}</p>
            <Link href="/menu#breakfast" className="btn-sun mt-8">See all breakfasts</Link>
          </div>
          <Anatomy />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
            <h2 className="h-big max-w-[14ch]">Come for the buns, stay for lunch</h2>
            <Link href="/menu" className="link text-lg">See the full menu</Link>
          </div>
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
            {favorites.map((d, i) => (
              <li key={d.name} className={`flex flex-col overflow-hidden rounded-[2rem] p-7 max-lg:last:md:col-span-2 ${tiles[i]}`}>
                <div className={`relative mb-6 h-56 md:h-64 ${d.art === "bun" ? "lg:h-[22rem]" : ""}`}>
                  {d.photo ? (
                    <Image src={d.photo} alt={d.name} fill sizes="(max-width: 768px) 90vw, 600px" className="rounded-2xl object-cover" />
                  ) : (
                    <Dish art={d.art} className={`h-full w-full ${d.art === "bun" ? "lg:-mt-3" : ""}`} />
                  )}
                </div>
                <div className="mt-auto flex items-start justify-between gap-4">
                  <h3 className="text-[1.75rem]">{d.name}</h3>
                  {d.price && <span className="font-display text-[1.75rem] leading-none">{d.price}</span>}
                </div>
                <p className="mt-3 max-w-[56ch] text-base leading-normal">{d.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-coral pt-20 md:pt-28">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <h2 className="text-[clamp(2.75rem,6.4vw,5.5rem)]">They came for a week. They stayed for breakfast.</h2>
          <div>
            <p className="text-xl leading-relaxed">
              Tim and Shantel Dolan are from Texas, where breakfast means eggs your way, biscuits from scratch and enough food that you skip lunch. They couldn&apos;t find that on the island, so they made it.
            </p>
            <Link href="/about" className="btn-ink mt-8">Read our story</Link>
          </div>
        </div>
        <div className="mt-16 md:mt-20">
          <Billboards />
        </div>
      </section>

      {/* Yellow wall, two portholes: this is what the back wall of the cafe looks like. */}
      <section className="band relative overflow-hidden bg-sun">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(180deg,transparent_0_88px,rgba(43,21,16,.06)_88px_91px)]" aria-hidden="true" />
        <div className="wrap relative">
          <div className="grid items-center gap-8 lg:grid-cols-[15rem_1fr_15rem] lg:gap-12">
            <Porthole view="turtle" className="hidden w-full lg:block" />
            <figure className="text-center">
              <blockquote className="font-display text-[clamp(2.5rem,5.6vw,4.75rem)] leading-[1.02] [text-wrap:balance]">&ldquo;{headline.quote}&rdquo;</blockquote>
              <figcaption className="mt-5 font-bold">{headline.author}, {headline.source}</figcaption>
            </figure>
            <Porthole view="ray" className="hidden w-full lg:block" />
          </div>
          <div className="mt-14 grid gap-10 border-t-[3px] border-ink pt-10 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr]">
            <div className="flex gap-8 lg:flex-col lg:gap-5">
              {scores.map((s) => (
                <p key={s.source}>
                  <span className="flex items-center gap-2 font-display text-5xl leading-none">{s.score}<Star className="h-8 w-8" /></span>
                  <span className="mt-1.5 block">{s.source}, {s.count}</span>
                </p>
              ))}
            </div>
            {reviews.map((r) => (
              <figure key={r.author}>
                <blockquote className="text-xl font-bold leading-snug">&ldquo;{r.quote}&rdquo;</blockquote>
                <figcaption className="mt-3">{r.author}<br />{r.source}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <h2 className="h-big max-w-[10ch]">Worth flying in for</h2>
            <p className="mt-5 max-w-[38ch]">Some things only come around once a year. Dates and prices go up on Facebook and Instagram first.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="btn-ink">Facebook</a>
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="btn-line">Instagram</a>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-[2rem] bg-coral p-8">
              <h3 className="text-4xl">The Gobbler</h3>
              <p className="mt-2 font-bold">November, until Thanksgiving</p>
              <p className="mt-5">Our Thanksgiving sandwich, with sweet potato fries on the side. Here for a limited time, then gone till next year.</p>
            </div>
            <div className="rounded-[2rem] bg-sea p-8 text-white">
              <h3 className="text-4xl">Christmas buns</h3>
              <p className="mt-2 font-bold">December, by pre-order</p>
              <p className="mt-5">Cinnamon rolls and dinner rolls by the dozen. Order on WhatsApp, pick up on Christmas Eve, take all the credit.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="band bg-sun-pale">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <h2 className="h-big max-w-[10ch]">Before you come</h2>
          <Faq />
        </div>
      </section>

      <section className="bg-sea pb-32 pt-20 text-white md:pt-28">
        <div className="wrap">
          <div className="mb-12 grid items-end gap-10 md:grid-cols-2 lg:gap-16">
            <div className="md:self-center">
              <h2 className="text-[clamp(3rem,7vw,6rem)]">Come hungry</h2>
              <p className="mt-5 max-w-[34ch] text-xl">Look for the blue porch with a giant bun on the roof. You&apos;ll manage.</p>
            </div>
            <Porch className="w-full" />
          </div>
          <FindUs />
        </div>
      </section>
    </>
  );
}
