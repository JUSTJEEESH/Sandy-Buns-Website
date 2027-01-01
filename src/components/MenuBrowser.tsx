"use client";

import { useEffect, useRef, useState } from "react";
import { menuSections, type MenuCategory } from "@/lib/menuData";
import { siteConfig } from "@/lib/siteConfig";
import { WhatsAppIcon } from "./icons";

interface Group {
  id: string;
  label: string;
  note?: string;
  categories: MenuCategory[];
}

const section = (title: string) => menuSections.find((s) => s.title === title)?.categories ?? [];
const lunch = (title: string) => section("Lunch").filter((c) => c.title === title);

const groups: Group[] = [
  { id: "bakery", label: "Bakery", note: "Ask at the counter for today's bakes and prices.", categories: section("Bakery") },
  { id: "breakfast", label: "Breakfast", note: "Served all day.", categories: section("Breakfast") },
  { id: "burgers", label: "Burgers", categories: lunch("Handmade Burgers") },
  { id: "sandwiches", label: "Sandwiches", categories: lunch("Sandwiches & Such") },
  { id: "starters", label: "Starters", categories: lunch("Appetizers") },
  { id: "salads", label: "Salads", categories: lunch("Salads") },
  { id: "drinks", label: "Drinks", categories: section("Beverages") },
];

/** Things only certain people will think to search for. */
const replies: [RegExp, string][] = [
  [/^brisket$/, "FRESH BRISKET ON THE BOARD!"],
  [/^howdy/, "Howdy! What can we get y'all?"],
  [/^(gig ?'?em|aggies?|whoop|12th man)/, "WHOOP! Table for twelve?"],
  [/longhorn|hook ?'?em/, "We're Aggies here. We'll still feed you."],
  [/beaver|buc-?ee|gas station|gas$/, "Wrong roadside stop, friend. But try the breakfast burrito."],
  [/^beans?$/, "Beans? In this Texas kitchen? Careful."],
  [/^(cowboy|yeehaw|rodeo)/, "Yeehaw. The cowboy candy is on the Mother Clucker."],
];

const normalize = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export default function MenuBrowser() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(groups[0].id);
  const bar = useRef<HTMLElement>(null);

  const q = normalize(query.trim());
  const shown = groups
    .map((g) => ({
      ...g,
      categories: g.categories
        .map((c) => ({ ...c, items: c.items.filter((i) => !q || normalize(`${i.name} ${i.description} ${i.keywords ?? ""}`).includes(q)) }))
        .filter((c) => c.items.length),
    }))
    .filter((g) => g.categories.length);
  const reply = replies.find(([pattern]) => pattern.test(q))?.[1];
  const count = shown.reduce((t, g) => t + g.categories.reduce((u, c) => u + c.items.length, 0), 0);

  // Highlight whichever section is under the sticky bar.
  useEffect(() => {
    const onScroll = () => {
      let current = groups[0].id;
      for (const g of groups) {
        const el = document.getElementById(g.id);
        if (el && el.getBoundingClientRect().top < 200) current = g.id;
      }
      if (window.innerHeight + window.scrollY > document.body.scrollHeight - 300) current = groups[groups.length - 1].id;
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keep the active chip visible on phones without moving the page itself.
  useEffect(() => {
    const el = bar.current?.querySelector<HTMLElement>(`[href="#${active}"]`);
    if (el && bar.current) bar.current.scrollTo({ left: el.offsetLeft - 20, behavior: "smooth" });
  }, [active]);

  return (
    <div className="pb-32">
      <div className="sticky top-[72px] z-40 bg-ink text-white">
        <div className="wrap flex items-center gap-6 max-md:!px-0">
          <nav ref={bar} aria-label="Menu sections" className="relative flex flex-1 gap-1 overflow-x-auto py-2.5 [scrollbar-width:none] max-md:px-5 [&::-webkit-scrollbar]:hidden">
            {groups.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                onClick={() => setQuery("")}
                aria-current={!q && active === g.id ? "true" : undefined}
                className="flex h-11 shrink-0 items-center rounded-full px-4 font-bold hover:bg-white/15 aria-[current=true]:bg-sun aria-[current=true]:text-ink"
              >
                {g.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="wrap pt-8">
        <label htmlFor="menu-search" className="mb-2 block font-bold">Craving something?</label>
        <div className="flex flex-wrap items-center gap-2.5">
          <input
            id="menu-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the menu"
            className="h-[52px] w-full rounded-full border-2 border-ink bg-white px-6 text-[17px] placeholder:text-ink/65 sm:w-80"
          />
          {["Brisket", "Chicken", "Bacon", "Veggie"].map((t) => {
            const on = q === normalize(t);
            return (
              <button
                key={t}
                type="button"
                aria-pressed={on}
                onClick={() => setQuery(on ? "" : t)}
                className="h-11 rounded-full bg-sun-pale px-4 font-bold hover:bg-sun aria-pressed:bg-ink aria-pressed:text-white"
              >
                {t}
              </button>
            );
          })}
        </div>
        <p role="status" className="mt-3 min-h-[1.7em]">
          {reply && <strong className="mb-1 block font-display text-2xl font-normal text-sea">{reply}</strong>}
          {q && (!count && reply ? null : count ? `${count} ${count === 1 ? "match" : "matches"} for "${query.trim()}"` : `Nothing matches "${query.trim()}". Try brisket, it's in a lot of things.`)}
        </p>
      </div>

      {shown.map((g) => (
        <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="wrap">
          <div className="grid gap-6 border-t-[3px] border-ink py-12 md:py-16 lg:grid-cols-[17rem_1fr] lg:gap-16">
            <div>
              <div className="lg:sticky lg:top-44">
                <h2 id={`${g.id}-h`} className="text-[2.75rem]">{g.label}</h2>
                {g.note && <p className="mt-3">{g.note}</p>}
              </div>
            </div>
            <div className="space-y-14">
              {g.categories.map((c) => {
                const titled = g.categories.length > 1 || g.id === "breakfast";
                const ItemHeading = titled ? "h4" : "h3";
                return (
                <div key={c.title}>
                  {titled ? <h3 className="mb-6 text-[1.75rem] text-sea">{c.title}</h3> : null}
                  {c.subtitle && <p className="mb-6 font-bold text-sea">{c.subtitle}</p>}
                  <ul className="grid gap-x-12 gap-y-8 md:grid-cols-2">
                    {c.items.map((i) => (
                      <li key={i.name}>
                        <div className="flex items-baseline justify-between gap-4">
                          <ItemHeading className="!font-body text-lg !font-bold !leading-snug">{i.name}</ItemHeading>
                          {i.price && <span className="shrink-0 text-lg font-bold">{i.price}</span>}
                        </div>
                        {i.popular && <span className="mt-1.5 inline-block rounded-full bg-sun px-3 py-0.5 text-sm font-bold">Fan favorite</span>}
                        <p className="mt-1.5 text-base leading-normal">{i.description}</p>
                      </li>
                    ))}
                  </ul>
                  {c.addOns && !q && (
                    <p className="mt-8 rounded-2xl bg-sun-pale px-6 py-4">
                      <strong>Add to any classic:</strong> {c.addOns.map((a) => `${a.name} ${a.price}`).join(", ")}
                    </p>
                  )}
                  {c.note && !q && <p className="mt-8 rounded-2xl bg-sun-pale px-6 py-4">{c.note}</p>}
                </div>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      <div className="wrap mt-4">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-[2rem] bg-sea p-8 text-white md:p-12">
          <div>
            <h2 className="text-4xl">Want it to go?</h2>
            <p className="mt-3">Message your order and we&apos;ll have it ready. Pay by card, cash, PayPal or bank transfer.</p>
          </div>
          <a href={siteConfig.whatsappOrderUrl} target="_blank" rel="noopener noreferrer" className="btn-sun">
            <WhatsAppIcon /> Order on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
