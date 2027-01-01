import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { Boat, CinnamonBun, Cloud, Dish, Palm, Waves } from "@/components/art";

export const metadata: Metadata = {
  title: "Our Story: Meet Tim & Shantel Dolan",
  description:
    "Meet Tim and Shantel Dolan, the Texas couple behind Sandy Buns Bakery & Cafe. From Texas A&M tailgates to a Caribbean kitchen in West End, Roatán.",
  alternates: { canonical: "/about" },
};

const values = [
  { title: "Made fresh daily", text: "Every biscuit, every bun, every sauce, made from scratch each morning. No shortcuts, no pre-made anything.", art: <CinnamonBun id="v" className="h-40" />, bg: "bg-sun" },
  { title: "Texas-sized portions", text: "We don't do small plates. When you sit down at Sandy Buns, you're going to leave full. That's a promise.", art: <Dish art="texas-benedict" className="h-40" />, bg: "bg-sea-bright" },
  { title: "No rush, no fuss", text: "Just good food, good coffee, and the kind of morning you came to the island for.", art: <Palm className="h-40" />, bg: "bg-coral" },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Our story", href: "/about" }]} />
      <section className="relative isolate overflow-hidden bg-sun pb-56 pt-14 md:pb-64 md:pt-20">
        <div className="wrap">
          <h1 className="max-w-[13ch] text-[clamp(3rem,7.4vw,6.5rem)]">Good food, no shortcuts</h1>
          <p className="mt-6 max-w-[38ch] text-xl font-medium">
            How a Texas couple traded tailgates for the Caribbean, and brought the whole kitchen with them.
          </p>
        </div>
        <Cloud className="absolute right-[6%] top-[14%] -z-10 hidden w-56 lg:block" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40">
          <Boat className="bob absolute -top-20 right-[14%] w-40 md:-top-28 md:w-60" />
          <Waves color="#22B3BD" className="drift-slow absolute top-0 h-full w-[200%] max-w-none" />
          <Waves color="#0B7A86" count={10} className="drift absolute top-[46%] h-full w-[200%] max-w-none" />
        </div>
      </section>

      <section className="band">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <p className="h-big font-display leading-[1.05] lg:sticky lg:top-32 lg:self-start">
            One week turned into two. Two turned into a month.
          </p>
          <div className="max-w-[60ch] space-y-6 text-lg">
            <p>Tim and Shantel Dolan didn&apos;t plan to open a restaurant on a tiny Caribbean island. They planned to visit for a week. Somewhere along the way, West End started feeling like home.</p>
            <p>They came from Texas, the kind where breakfast means three meats, eggs your way, biscuits from scratch, and enough food on the plate that you don&apos;t need lunch. When they couldn&apos;t find that on the island, they decided to make it themselves.</p>
            <p>Sandy Buns started small: just a few tables, a handful of recipes, and a stubbornness about doing things from scratch. The cinnamon buns came first. Then the biscuits. Then the Texas Benedict. Word spread fast. Now it&apos;s the kind of place where you show up once and end up coming back all week.</p>
            {/* 12th man easter egg */}
            <p>The Dolans like to say there&apos;s always room for one more, a 12th man at the table, so to speak. That Texas hospitality didn&apos;t stay in College Station. It followed them to the Caribbean.</p>
          </div>
        </div>
      </section>

      <section className="pb-32">
        <div className="wrap">
          <ul className="grid gap-5 md:grid-cols-3">
            {values.map((v) => (
              <li key={v.title} className={`rounded-[2rem] p-8 ${v.bg}`}>
                {v.art}
                <h2 className="mt-8 text-3xl">{v.title}</h2>
                <p className="mt-3">{v.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/menu" className="btn-ink">See the menu</Link>
            <Link href="/visit" className="btn-line">Plan your visit</Link>
          </div>
        </div>
      </section>
    </>
  );
}
